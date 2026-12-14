---
layout: ../layouts/Page.astro
title: Research
excerpt: "Pushkar Kolhe’s research on learning from human feedback, online education, and robotics at Georgia Tech."
tags: [pushkar, kolhe, research, machine learning, robotics, education]
toc: true
tocDepth: 2
---

At Georgia Tech, I worked on robots that play chess, exams that adapt to students, and machine learning models that learn from people who sometimes get things wrong.

How much should a robot trust its depth sensor? How much should a teacher trust a peer review? In both cases, I wanted to know how to make a good decision when the evidence is imperfect.

[See my publications on Google Scholar](https://scholar.google.com/citations?user=3YLnqPgAAAAJ&hl=en)

## Machine Learning

### Active Learning with Imperfect Oracles · 2020

An active learning algorithm decides which examples to ask a human to label next. Many algorithms assume that the human always knows the right answer. In machine learning, we call that person an “oracle.” I think that’s optimistic.

I extended BatchBALD to include a question with a known answer in each batch. The model uses the response to estimate how reliable the person is and how much confidence to place in their other answers.

[Paper](https://realworldml.github.io/files/cr/47_final.pdf) · [Slides](https://realworldml.github.io/files/slides/47_presentation.pdf) · [ICML 2020 Workshop on Real World Experiment Design and Active Learning](https://realworldml.github.io/icml2020/accepted/)

### Machine Learning for Computational Biology · 2017

I collaborated on MotifMark, a project that applied machine learning to pattern recognition in computational biology.

[MotifMark, IEEE EMBC 2017](https://pubmed.ncbi.nlm.nih.gov/29060747/)

<a id="online-learning"></a>

## Online Education

### Peer Grading · 2016

How do you grade hundreds of short answers without hiring an army of teaching assistants?

We turned students’ answers into multiple-choice questions for their classmates. Instead of assigning a score, reviewers picked the answers they thought were correct.

That let us model two skills separately. Can you write a correct answer? Can you recognize one when someone else writes it?

[Peer Reviewing Short Answers using Comparative Judgement](/files/peer_grading.pdf) · ACM Learning @ Scale 2016

### Personalized Exams · 2015

A professor can raise a class’s average score by making the exam easier. Did anyone learn more?

We designed personalized exams to measure how much a student improved over a course. We modeled the exam as a Bayesian game and borrowed ideas from auction theory to give teachers an incentive to maximize learning.

[Personalized Exams and Learning in Massive Open Online Courses](https://crowdml.cc/icml2015/papers/CrowdML-Paper20.pdf) · [CrowdML Workshop at ICML 2015](https://crowdml.cc/icml2015/)

## Robotics

<a id="whole-body-dynamic-manipulation"></a>

### Whole-Body Dynamic Manipulation · 2010

Our two-wheeled robot, Sparky, weighed **4.3 kg**. We got it to push a **6 kg box of books** while balancing on its wheels.

We compared three ways to move heavy objects. Our analysis suggested that lifting and pulling could move more weight than a simple push. The catch was finding somewhere to lift. For the box of books, we used a simple push and adjusted Sparky’s posture to get the box moving.

[Dynamic Pushing Strategies, ICRA 2010](https://repository.gatech.edu/server/api/core/bitstreams/9ae61049-2ed2-46d1-9580-cad7cc25e818/content) · [Equations of Motion, technical report](https://repository.gatech.edu/server/api/core/bitstreams/5ba5c167-3e8d-4465-8cd3-00738f0d6c65/content)

Another balancing robot from our lab was [Golem Krang](https://www.youtube.com/watch?v=7TjKxjQOzVw).

<iframe title="Dynamic robot manipulation" loading="lazy" width="320" src="https://www.youtube.com/embed/D-XFZkbLc14" frameborder="0" allowfullscreen></iframe>

<a id="robot-chess"></a>

### Robot Chess · 2010–2011

A chess engine can tell you where to move a knight. It has less to say about what to do if you knock over a bishop on the way.

I worked on the perception system for Golem Chesster. We used a MESA SR4000 depth sensor to locate pieces on the board. Chesster finished second at the 2010 AAAI Robot Chess Challenge.

We later used chess to test Motion Grammar, a way to describe how a robot should respond when a piece falls over, lands off-center, or a human reaches across the board.

[Golem Chesster, AAAI Workshop 2010](https://cdn.aaai.org/ocs/ws/ws0651/2348-9689-1-PB.pdf) · [The Motion Grammar for Physical Human-Robot Games, ICRA 2011](https://dyalab.mines.edu/papers/dantam2011chess.pdf)

<iframe title="Golem Chesster playing chess" loading="lazy" width="320" src="https://www.youtube.com/embed/0D9yPcAj3ag" frameborder="0" allowfullscreen></iframe>

[Watch Neil Dantam’s robot play chess using Motion Grammar](https://www.youtube.com/watch?v=4jbnDlVnyrE&t=175s)

<a id="planning-for-logistics"></a>

### Planning for Logistics · 2010–2012

Two stacks of boxes can look identical from the outside and behave very differently when you move them. With researchers at NIST, we used physics simulations to study how the boxes inside a pallet interlock and how well different measures predict stability.

We also helped design the [Virtual Manufacturing and Automation Competition](https://www.youtube.com/watch?v=elBFCzkV49o) at ICRA in 2010 and 2011.

[Planning in Logistics, a survey](https://repository.gatech.edu/server/api/core/bitstreams/a5617aa1-4c21-462e-afec-c89893e9a1b5/content) · [Pallet Stacking Simulation, SIMPAR 2010](https://www.nist.gov/publications/using-simulation-assess-effectiveness-pallet-stacking-methods)

<iframe title="Planning and simulation for pallet stacking" loading="lazy" width="320" src="https://www.youtube.com/embed/nbV5HSukF4c" frameborder="0" allowfullscreen></iframe>

Could we design a warehouse so that robots can always get out of each other’s way? We developed a way to represent warehouse routes as a tree and proved that the corresponding motion planning problem always has a solution for the trees our method generates.

[Finding Graph Topologies for Feasible Multirobot Motion Planning, IROS 2012](https://doi.org/10.1109/IROS.2012.6386147)

### RoboCup 2008

I was part of GTCMUnited, a joint Georgia Tech and Carnegie Mellon team. We reached the International League final in the inaugural NAO League at RoboCup 2008.

We lost in a penalty shootout. Apparently, even robots have to experience the heartbreak of football.

You can watch the final below. As you can tell from the video quality, it was filmed on a potato.

<iframe title="RoboCup 2008 final" loading="lazy" width="320" src="https://www.youtube.com/embed/X84abtckFhs" frameborder="0" allowfullscreen></iframe>

<a id="software"></a>

## Open-Source Software

* [Hybrid tracker for OpenCV](https://code.google.com/archive/p/google-summer-of-code-2011-opencv/downloads) tracks objects in video. [Watch it in action](https://www.youtube.com/watch?v=gIcCDG_Qq6w).
* [DART](https://dartsim.github.io/) is a toolkit for simulating the dynamics of robots and animated characters.
* [ABAGAIL](https://github.com/pushkar/ABAGAIL) is a Java library for machine learning and randomized optimization.

## Videos

If ever there is a robot uprising, I want to leave proof here that I was involved.

* [Golem](https://www.youtube.com/watch?v=VwDK7y22kkc) · [Hubo](https://www.youtube.com/watch?v=FghvoymMGRE)
* [Golem Krang Lab: The Making](https://www.youtube.com/watch?v=CNk_TSjKpdM)
* [Golem Krang](https://www.youtube.com/watch?v=7TjKxjQOzVw)
* [Care-o-bot](https://www.youtube.com/watch?v=l1-20MeFQb4)
* [Robocon 2007](https://www.youtube.com/watch?v=ShOeujl-fOM)
* [Robocon 2005](https://www.youtube.com/watch?v=T0DoGqHhcOU)
