# Methodology

## Where the data come from
Every earthquake comes from the USGS ComCat catalog, queried through the FDSN event service. Quarry blasts, explosions and other non-tectonic events are excluded. The browser queries the catalog and the feed of the last day directly, so an earthquake from an hour ago is already counted.

## How the answer is decided
One fixed reading that the controls cannot move: M6+ earthquakes, aftershocks included, counted over the 365 days ending today and compared with the same window in every year since 1976. Selecting M7+ or mainshocks changes the charts, not the answer. The 30-day view reads the same series over 30 days.

## The five levels
The edges are the 5th, 25th, 75th and 95th percentiles of the past windows: the middle band is half of all years, and each extreme is five years in a hundred. They move as the record grows; the counts in the table are those percentiles rounded to whole earthquakes.

## A year is 365 days
Comparing a part-finished calendar year with complete ones would favor or penalize it depending on the date, so by default a full twelve months ending today is used, measured against windows that ended on the same date in earlier years. The cumulative chart can switch to the calendar year, compared with the same date in every past year. The yearly chart always uses 365-day windows.

## Other dates
The date field moves the whole page to the year, or the 30 days, ending on any day since 1977. That year is then compared with every other complete year in the record, before and after it.

## The last 30 days
It is not compared with the same 30 days in each earlier year, but with every other 30-day stretch since 1976 (one per day, about 18,000), leaving out those that overlap it. Earthquakes keep no calendar. The frequency counts separate spells, not days: qualifying days less than 30 days apart count once.

## Magnitudes
The preferred ComCat magnitude is used, which for M6+ is almost always already an Mw. Magnitudes before 1984 are not replaced one by one with Mw (W-phase, GCMT, body-wave).

## Aftershocks
"Mainshocks only" applies nearest-neighbor declustering (Zaliapin and Ben-Zion) to M6+: each earthquake is linked to the nearest earlier one using a measure that combines time, 3D distance (depth counts) and the magnitude of the earlier event. The threshold between aftershocks and background seismicity is fitted to the data with a Gaussian mixture. An event is removed only if its parent is earlier and of equal or larger magnitude.

## The record
It starts in 1976, when the Global CMT catalog begins. Only M6+ and M7+ are offered: below M6, the yearly count depends partly on how many seismometers were operating each year.

## Shaded ranges
The bands in the cumulative chart show where, on each day of the window, the middle 50% and the middle 90% of the past windows fell.
