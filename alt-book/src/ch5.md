# Chapter 5: What a Duty Cycle Is and Why Everything Downstream Depends on It

## From Noise Factors to Numbers

Chapter 4 ended with a P-diagram for an industrial gearbox and a list of noise factors it could not fully control: torque spikes from the driven load, ambient temperature swings, contamination ingress, lubricant degradation, manufacturing variation, installation misalignment. That list was qualitative — it said *these things vary*, not *by how much, how often, or for how long*.

Part II exists to close that gap. A duty cycle is the answer to the question a P-diagram can only ask: given everything the design has to survive, what does "survive" actually mean in numbers a test lab, a life-stress model, and a DFMEA occurrence rating can all use? This chapter defines what a duty cycle is, establishes the non-negotiable rule that a specified life must be expressed in the duty cycle's own units rather than generic hours, and shows — through a fully worked example — what happens when a design team defines a duty cycle from a single "average" assumption instead of the real distribution of how customers actually use the product.

## 5.1 Duty Cycle, Defined

Kurt Munson's HBM Prenscia tutorial on accelerating physical validation gives the definition this book uses throughout: a **duty cycle** — also called a **mission profile** or a **durability schedule** — is the set of loading events representative of the real usage environment a product will actually experience. It is described as critical to understanding durability, and it is explicitly *not* whatever loading condition happens to be convenient to reproduce in a lab.

That last point is worth dwelling on, because it is the single most common way duty cycles go wrong in practice. A test lab has a shaker table rated for a certain force, a thermal chamber with a certain ramp rate, a load frame with a certain stroke length. It is tempting — often unconsciously — to let the duty cycle definition drift toward "what the lab can easily run" rather than "what the customer actually does." A duty cycle defined this way will produce a perfectly repeatable, perfectly documented test that verifies nothing about field performance, because the loading events it reproduces were chosen for lab convenience, not because they represent the real usage environment.

A duty cycle is not a single number. It is a *set* of loading events — which is already a hint that a duty cycle built from one "typical" or "average" condition is, by definition, an incomplete duty cycle. Section 5.4's real-world example makes this concrete with a case where an "average" assumption looked reasonable, was internally consistent, and still under-predicted field failures by a wide margin because it collapsed a distribution of real usage into a single point.

## 5.2 Specify Life in the Duty Cycle's Own Units — Never in Raw Hours Alone

O'Connor and Kleyner make a deceptively simple point in their treatment of stating a reliability requirement (§17.6.3) that has large downstream consequences: **specified life parameters must clearly state the life characteristic**, and for many products, a number of hours by itself is not a usable life characteristic at all. Their examples are direct: the life of a switch, a sequence valve, or a data recorder cannot be usefully stated merely as a number of hours. The life must instead be related to the duty cycle — for a switch, that means switch reversals and the frequency at which they occur; for a sequence valve, sequencing operations and their frequency; for a data recorder, the anticipated operating cycles on record, playback, and switch on/off.

The general principle behind these three examples is that the life parameter should be stated as whatever time-dependent function actually drives damage — distance travelled, switching cycles, load reversals — or, if it is stated as a time, it must come with an explicit, stipulated operating cycle attached to that time. A number of hours with no operating cycle attached is not a specification; it is a placeholder that looks like a specification.

This is not a new idea in this book — Chapter 2's ECU example already showed the danger of assuming 24 operating-hours-per-day when the real duty cycle was closer to 400 hours per year, a roughly 22-fold difference in the implied operating-hour failure rate. What §17.6.3 adds is the more general form of that lesson: for many products the correct unit of life is not hours at all. A washing machine motor's life is naturally expressed in wash cycles, not operating hours. A relay's life is naturally expressed in switching operations. A gearbox's life, from Chapter 4, could be expressed in output-shaft revolutions or in load-reversal cycles depending on which failure mechanism (wear vs. fatigue) actually governs. Choosing the right unit is itself a duty-cycle decision, and it has to be made before any acceleration factor or DFMEA occurrence rating can be computed, because both of those depend on knowing what "one cycle" of stress actually means for the product in question.

@@widget units | Six product cards: a switch, a sequence valve, a data recorder, a washing machine motor, a relay and a gearbox. Tapping a card shows the unit its life should be stated in, instead of hours.

## 5.3 The Rule of Ten, Applied to a Duty-Cycle Error Specifically

Chapter 1 introduced the Rule of Ten as the economic argument for the entire book: the cost of correcting a defect rises roughly an order of magnitude with every program phase it survives into. A wrong duty cycle is one of the most dangerous categories of defect the Rule of Ten describes, because unlike a resistor tolerance error — which is visible the moment someone checks the part against the requirement — a duty-cycle error is invisible by construction. It does not show up as a failed test. It shows up as a *passed* test that told you nothing, because every acceleration factor computed from a life-stress model (Part IV) and every occurrence rating assigned in a DFMEA (Part III) is only as correct as the duty cycle it was calculated against.

Concretely: an acceleration factor converts a short, high-stress lab test into an equivalent amount of field life, using a life-stress relationship (Arrhenius, Coffin-Manson, and similar models covered in Part IV) whose inputs include the field stress level and the field duty cycle. If the duty cycle used in that calculation understates real field usage — as an "average" assumption tends to do whenever real usage has a meaningful heavy-use tail — every acceleration factor computed downstream inherits that understatement silently. The test report will show a clean pass, a defensible-looking acceleration factor, and a calculated equivalent field life that is actually optimistic. Nobody along that chain did anything wrong at the arithmetic level; the error was seeded once, at the duty-cycle stage, and then propagated with full statistical rigor through every later calculation. This is precisely the failure pattern Chapter 1 warned about: a test executed flawlessly that tells you nothing useful, because the input to it was wrong several steps earlier.

The same logic applies to DFMEA occurrence ratings (Part III, Chapter 11 onward). An occurrence rating is a judgment about how often a failure cause actually happens in the field, and that judgment is implicitly a duty-cycle judgment — how often does the stress event that triggers the cause actually occur, at what magnitude, for what fraction of the customer population? A DFMEA built against an "average" duty cycle will systematically under-rate occurrence for any failure cause that is driven disproportionately by the usage tail, which is exactly the mechanism behind this chapter's real-world example below.

## Real-World Example: Consumer Appliance — A Washing Machine Motor Duty Cycle Built From an Average Assumption

### The scenario

A washing machine manufacturer needs to estimate warranty cost for a motor whose dominant failure mechanism is fatigue driven by the mechanical load the motor sees during the spin cycle — averaging roughly 100 cycles of use in the product's first year. The motor was designed and validated against a single representative load condition intended to capture "typical" customer usage: a wash load somewhere in the middle of the range the machine is rated to carry.

This is precisely the failure pattern Section 5.1 warned about. A single representative test load is not a duty cycle — it is a convenient stand-in for one, and the manufacturer's own field-facing question exposes the gap immediately: *which load size should actually be used to predict warranty returns*, when real customers do not all load the machine the same way?

### Building the real duty cycle: a customer usage survey

To answer that question honestly, the manufacturer conducted a survey of a representative sample of customers, recording the actual maximum load size placed into their machines. The resulting distribution looked nothing like a single point estimate:

@@say The survey table. Four percent of users load at most 2 kilograms. Forty-two percent load 3 kilograms, bringing the cumulative share to 46 percent. Forty percent load 4 kilograms, cumulative 86 percent. Twelve percent load 5 kilograms, cumulative 98 percent. And 1.7 percent load 6 kilograms, cumulative 99.7 percent.
| Maximum load (kg) | Percent of users | Cumulative percent |
|---|---|---|
| 2 | 4% | 4% |
| 3 | 42% | 46% |
| 4 | 40% | 86% |
| 5 | 12% | 98% |
| 6 | 1.7% | 99.7% |

This distribution was fitted to a lognormal model with μ = 1.12 and σ = 0.243. Two things are worth noticing immediately. First, the bulk of customers — 86% — load the machine at 4 kg or below, which is exactly the range a designer choosing a single "typical" test load would naturally have picked. Second, a real tail exists above that range: roughly 14% of customers routinely load the machine at 5 kg or more, and the tail extends up to and beyond the machine's stated maximum allowable load of 6 kg. A duty cycle built from the median or modal customer alone — the design team's original "typical load" assumption — silently discards that entire tail.

### Why the tail matters: load-life data at each load level

The next step was to characterize how motor life actually depends on load. Representative motor samples were tested to failure at five different load levels, and Weibull analysis was used to determine the percentage of the population failing by 100 cycles — the roughly one-year usage mark — at each load:

@@say The load-life table: the percentage of motors failed by 100 cycles at each load. At 4 kilograms, 2.73 percent. At 5 kilograms, 10.32 percent. At 6 kilograms, 20.6 percent. At 7 kilograms, 32 percent. At 9 kilograms, 54.6 percent.
| Maximum load (kg) | Percent failed by 100 cycles |
|---|---|
| 4 | 2.73% |
| 5 | 10.32% |
| 6 | 20.6% |
| 7 | 32.0% |
| 9 | 54.6% |

@@widget survey | Two things are drawn against load size in kilograms. Bars show the share of customers at each load, from the survey: a tall cluster at 3 and 4 kilograms and a short tail at 5 and 6. A rising curve shows the percentage of motors that fail within 100 cycles at each load: under 3 percent at 4 kilograms, about 10 percent at 5, about 21 percent at 6, and over half at 9. A slider chooses a single test load. At the typical 4 kilograms, the readout shows that 14 percent of customers load more than the test did, and that the failure rate at the rated maximum of 6 kilograms is nearly eight times the rate at the test point.

This table is the quantitative heart of the pitfall this chapter is built around. Moving from a 4 kg load to a 6 kg load — a 50% increase in load, well within the range real customers actually use — increases the one-year failure percentage by a factor of nearly 8, from 2.73% to 20.6%. A duty cycle that represents "typical" usage with a single 4 kg test point would predict a warranty failure rate roughly an order of magnitude lower than what the heavy-load tail of the customer population actually experiences. The design was not under-engineered against its own test condition; it was under-tested against the real spread of customer usage, in exactly the same way Chapter 4's gearbox was under-tested against noise factors nobody had written down.

### Combining the two distributions: load-strength interference

To turn this into an actual warranty-cost estimate rather than a qualitative warning, the manufacturer treated the problem as a load-strength interference calculation: the *load* the customer applies is itself a random variable (the lognormal distribution from the usage survey), and the motor's *strength* — its capacity to survive that load for a given number of cycles — is also a random variable, fitted here to a three-parameter Weibull distribution with β = 1.69, η = 6.67, and γ = 3.2 from the fatigue test data. Warranty failures occur whenever a customer's applied load, sampled from the usage distribution, exceeds the motor's strength, sampled from the capability distribution, for a given unit.

Because neither distribution is normal, there is no closed-form solution for the overlap area between the two curves, so the manufacturer used Monte Carlo simulation — 10,000 simulated units, each with an independently sampled customer load and an independently sampled motor strength — to estimate the fraction of cases where load exceeded strength. The result: approximately **1.2%** of the population was expected to fail from this mechanism during the warranty period, a figure the manufacturer used directly to size the warranty reserve.

@@widget interference | Two probability curves on one load axis in kilograms. The load curve, from the customer survey, is a narrow hump peaking near 3 kilograms. The strength curve, from the fatigue tests, starts at 3.2 kilograms and spreads far to the right, peaking around 7. The two overlap only in a small region between about 3.2 and 5 kilograms. A unit fails when a customer's load, drawn from the first curve, exceeds that motor's strength, drawn from the second. With the chapter's values the calculated overlap is about 1.2 percent. A button runs the ten-thousand-unit Monte Carlo simulation, and sliders shift the customer loads heavier or make the motor stronger to show how sensitive the warranty figure is.

The essential lesson is procedural, not just numerical: **1.2% is a defensible answer, and a single-average-load test could never have produced it.** A single test point produces a pass/fail result at one condition; it cannot produce a population failure percentage, because a population failure percentage requires knowing the full shape of both the usage distribution and the capability distribution, not just their central tendencies.

### The multi-modal wash-cycle dimension the load survey alone does not capture

The load-size survey above already shows why an average assumption fails even along a single dimension of usage — how much a customer loads the machine. A full duty cycle for a washing machine motor has a second dimension the load survey by itself does not resolve: which *wash program* the customer selects. A delicate cycle, a normal cycle, a heavy-duty cycle, and a spin-only cycle do not just differ in duration — they differ in spin speed, peak spin RPM ramp rate, and the mechanical shock loading imposed as an unbalanced load is detected and corrected. A customer who consistently selects the heavy-duty cycle is not just applying a heavier load in the load-size sense measured by the survey; that customer's motor experiences a systematically different loading *event* at every cycle, with its own stress magnitude and its own frequency of occurrence.

This second dimension is a natural extension of the same lesson rather than a literal continuation of the cited load-strength case above, and it is worth flagging as exactly that: the customer usage survey and Weibull-fatigue analysis are drawn directly from the cited source's Example 5.3; the wash-program dimension is added here because it is the concrete, product-specific illustration of the outline's "delicate vs. heavy-duty vs. spin-only" blind spot, and it shows that even a properly distribution-based duty cycle (the load-strength model above) can still be built on an incomplete population if it quietly collapses a second, genuinely multi-modal usage variable — program selection — into the same single load distribution used for every program. A rigorous duty cycle for this motor would treat wash-program selection as its own categorical variable, with its own load distribution, spin profile, and frequency of selection, rather than blending all programs into one aggregate load-size survey.

### Outcome

The corrected approach — survey-based load distribution, test-based capability distribution, and a load-strength interference calculation — gave the manufacturer a defensible 1.2% warranty failure estimate instead of a single-point test result that would have implied near-zero failures. The deeper organizational lesson is the one this chapter is built around: the manufacturer only got to a correct answer because someone asked *which load size should be used* instead of accepting the design team's original single-load assumption. That question is precisely the discipline Section 5.1's definition demands — a duty cycle is a set of loading events representative of real usage, not whichever single condition looked reasonable at the design review.

## Common Pitfalls

**Collapsing a multi-modal usage population into one "average" profile.** The washing machine example shows this at two levels simultaneously: within a single usage dimension (load size), where an "average" 4 kg assumption discarded a tail that fails at nearly 8 times the rate; and across usage modes (wash-program selection), where blending delicate, normal, heavy-duty, and spin-only cycles into one aggregate load figure hides the fact that each program is really its own loading event with its own frequency and severity. Whenever real customers can be segmented into meaningfully different usage patterns — light users vs. heavy users, one operating mode vs. another, one climate vs. another — a single averaged duty cycle is a modeling shortcut that quietly deletes the segments that usually matter most.

**Ignoring the tail — the 90th–98th percentile heavy user.** In the load-survey data above, the top few percent of users (5–6 kg loads and beyond) are a small fraction of the population by count but, because failure percentage rises steeply with load, they are frequently the fraction that drives most of the actual warranty cost. This is a general pattern, not specific to washing machines: warranty and field-failure data across many product categories are disproportionately generated by a usage tail that a "typical customer" duty cycle never represents. A duty cycle exercise that reports only a mean or median usage value, without characterizing the distribution's tail, is very likely under-stating the failure rate the field will actually see — which is exactly the silent, downstream error Section 5.3 described in terms of acceleration factors and occurrence ratings.

## Where We're Headed

The washing machine example depended on two pieces of data the manufacturer had to go get: a customer usage survey and a set of load-life fatigue tests. Chapter 6 addresses the general problem those two data-gathering efforts represent — how a design team actually collects the data a real duty cycle requires, covering field instrumentation and data-logging campaigns, road-load-style acquisition of vibration spectra, and the rainflow-counting techniques used to turn raw time-history data into a usable load spectrum. Chapter 7 then addresses the harder case this chapter's example was fortunate to avoid: what to do when, as is common for a genuinely new design, no field or survey data exists yet at all.

## Sources

1. Munson, K., HBM Prenscia, *Methods for Accelerating Physical Validation*, Tutorial 2 — duty cycle definition ("set of loading events representative of the real usage environment"; mission profile / durability schedule terminology).
2. O'Connor, P.D.T. & Kleyner, A., *Practical Reliability Engineering*, §17.6.3 — stating the reliability requirement; specified life parameters tied to duty-cycle units (switch reversals, sequencing operations, record/playback/switch-on-off cycles) rather than raw hours.
3. O'Connor & Kleyner, *Practical Reliability Engineering*, Chapter 5, Example 5.3 (Load–Strength Interference) — washing machine motor case: customer load survey (Table 5.3), load-vs-life Weibull fatigue data (Table 5.4), lognormal load distribution (μ = 1.12, σ = 0.243), three-parameter Weibull strength distribution (β = 1.69, η = 6.67, γ = 3.2), and Monte Carlo load-strength interference simulation (1.2% warranty failure estimate).
4. Chapter 1 of this book — the Rule of Ten (Bertsche, Fig. 1.5) and its application to the cost of a downstream discovery vs. an early one, extended here specifically to duty-cycle errors and their propagation into acceleration factors and DFMEA occurrence ratings.
5. Chapter 2 of this book — the ECU operating-hours example, illustrating the same "assumed usage intensity vs. real usage intensity" error this chapter generalizes to non-hour duty-cycle units.
6. Chapter 4 of this book — the P-diagram's noise-factor list, which this chapter's opening frames as the qualitative input that Part II converts into a quantified duty cycle.
