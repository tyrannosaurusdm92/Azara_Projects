#!/usr/bin/env python3
"""Latest full integration validator. The prior 43/44/101-count script is archived."""
from pathlib import Path
import runpy
runpy.run_path(str(Path(__file__).with_name('validate_2026_11_21_full.py')),run_name='__main__')
