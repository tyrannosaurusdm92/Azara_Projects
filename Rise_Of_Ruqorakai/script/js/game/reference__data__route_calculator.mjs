// Rise of Ruqorakai — proposed Classical Belavadós timetables
// Inputs: json/atlas/transport__direct_timetables.json, settlement IDs, 21-hour civic time.
// Real time-ordered timetable routing; NOT an Earth 24-hour clock. No I/O or network dependencies.
export const AZARA_MINUTES_PER_DAY = 21 * 60;
export const AZARA_DAYS_PER_WEEK = 6;
const UNITS = [
  ['Mahovia', '🔷', 100000n], ['Isilvora', '🟡', 10000n],
  ['Veneirosa', '🟢', 1000n], ['Gargetia', '⚪', 100n],
  ['Eucolonia', '🟤', 10n], ['Tzorbania', '🟠', 1n]
];
export function coinDisplay(minorUnits) {
  let amount = BigInt(minorUnits);
  if (amount < 0n) throw Error('Negative fares are not allowed');
  const shown = [];
  for (const [name, emoji, unit] of UNITS) {
    const count = amount / unit;
    amount %= unit;
    if (count) shown.push(`${count} ${emoji} ${name}`);
  }
  return shown.join(', ') || '0 🟠 Tzorbania';
}
export function parseCivicClock(clock) {
  const m = /^(\d{2}):(\d{2})$/.exec(clock);
  if (!m) throw Error('Expected an Aza’ra HH:MM clock');
  const h = Number(m[1]), min = Number(m[2]);
  if (h >= 21 || min >= 60) throw Error('Valid civic hours are 00–20');
  return h * 60 + min;
}
export function nextDeparture(route, notBeforeAbsoluteMinute) {
  if (!Number.isFinite(notBeforeAbsoluteMinute) || notBeforeAbsoluteMinute < 0)
    throw Error('Expected nonnegative absolute Aza’ra minutes');
  const allowed = new Set(route.operatingWeekdays || [1,2,3,4,5,6]);
  const departures = (route.departuresAtBothEndsLocal || []).map(parseCivicClock);
  const startingDay = Math.floor(notBeforeAbsoluteMinute / AZARA_MINUTES_PER_DAY);
  for (let offset = 0; offset < AZARA_DAYS_PER_WEEK + 2; offset++) {
    const day = startingDay + offset;
    const weekday = (day % AZARA_DAYS_PER_WEEK) + 1;
    if (!allowed.has(weekday)) continue;
    for (const clockMin of departures) {
      const absolute = day * AZARA_MINUTES_PER_DAY + clockMin;
      if (absolute >= notBeforeAbsoluteMinute) return absolute;
    }
  }
  return null;
}
export function canBoard(route, credentials = {}) {
  if (route.mode !== 'portal') return true;
  return (credentials.highRankingOfficial === true || credentials.qualifyingRoyalty === true) &&
    credentials.arcaneTransitAuthorityPassValid === true &&
    credentials.originPortalClearance === true &&
    credentials.destinationPortalClearance === true &&
    Array.isArray(credentials.approvedPortalRouteIds) && credentials.approvedPortalRouteIds.includes(route.id);
}
// Earliest-arrival path with actual future departures at each stop; costs sum in integer Tzorbania.
// startingDayIndex starts at 0, civic 21-hour day; route services are symmetrical by definition.
export function planItinerary({fromId, toId, services, startingDayIndex = 0,
                               clock = '00:00', credentials = {}}) {
  if (!Number.isInteger(startingDayIndex) || startingDayIndex < 0)
    throw Error('startingDayIndex must be a nonnegative integer');
  const start = startingDayIndex * AZARA_MINUTES_PER_DAY + parseCivicClock(clock);
  if (fromId === toId) return {departureAbsoluteMinute:start, arrivalAbsoluteMinute:start,
                                  totalFareMinorUnits:'0', fareDisplay:coinDisplay('0'),legs:[]};
  const graph = new Map();
  for (const svc of services) {
    if (!canBoard(svc, credentials)) continue;
    for (const [a,b] of [[svc.fromId,svc.toId],[svc.toId,svc.fromId]]) {
      if (!graph.has(a)) graph.set(a, []);
      graph.get(a).push({destination:b, service:svc});
    }
  }
  const cost = new Map([[fromId, start]]), previous = new Map(), visited = new Set();
  while (true) {
    let current = null, best = Infinity;
    for (const [node, arrival] of cost) {
      if (!visited.has(node) && arrival < best) {current=node;best=arrival;}
    }
    if (current === null || current === toId) break;
    visited.add(current);
    for (const {destination,service} of graph.get(current) || []) {
      const depart = nextDeparture(service,best);
      if (depart === null) continue;
      const arrive = depart + service.journeyMinutes;
      if (arrive < (cost.get(destination) ?? Infinity)) {
        cost.set(destination, arrive);
        previous.set(destination, {from:current, to:destination,
                                    routeId:service.id, mode:service.mode,
                                    departureAbsoluteMinute:depart,
                                    arrivalAbsoluteMinute:arrive,
                                    fareMinorUnits:String(service.fareMinorUnits)});
      }
    }
  }
  if (!cost.has(toId)) return null;
  const legs = [];let node = toId;let fare = 0n;
  while (node !== fromId) {
    const leg = previous.get(node);
    if (!leg) throw Error('Unreachable predecessor in transit path');
    legs.push(leg);fare += BigInt(leg.fareMinorUnits);node = leg.from;
  }
  legs.reverse();
  return {departureAbsoluteMinute:start, arrivalAbsoluteMinute:cost.get(toId),
    journeyMinutes:cost.get(toId)-start,
    arrivalDayIndex:Math.floor(cost.get(toId) / AZARA_MINUTES_PER_DAY),
    arrivalClock:`${String(Math.floor(cost.get(toId)%AZARA_MINUTES_PER_DAY/60)).padStart(2,'0')}:${String(cost.get(toId)%60).padStart(2,'0')}`,
    totalFareMinorUnits:fare.toString(),fareDisplay:coinDisplay(fare),legs};
}
