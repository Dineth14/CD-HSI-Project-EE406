---
week: 3
title: ORBIT-Mamba, first full manuscript draft
dates: 14 – 20 Dec 2026
phase: report
summary: We finished the first complete draft of ORBIT-Mamba, our journal manuscript for IEEE Transactions on Geoscience and Remote Sensing, with its experiments, tables and figures. It is not submitted yet, so this entry describes the method and holds back the results.
published: true
updated: 2026-12-23
github: ""
---

## Activities completed

- Completed the first full draft of **ORBIT-Mamba: Objective-Specific Temporal Representations and Training-Only Boundary Supervision for Remote Sensing Change Detection**, written in the IEEE TGRS format.
- Wrote all sections: introduction, related work, methodology, experiments and discussion, and conclusion, with the reference list.
- Prepared the result tables and figures: architecture diagram, operator study, ablations, cross-dataset tests, efficiency, and boundary and changed-area analyses.

The draft already covers the operator study, comparative benchmarking and structural analysis that the [registered plan](#/s/timeline) schedules for weeks 7 to 12.

## The method in brief

ORBIT-Mamba turns the EE406 idea into a concrete model: recognising a changed region and drawing its boundary get different temporal evidence, and boundary supervision shapes the encoder during training only.

- **Shared encoder.** One ImageNet-pretrained VMamba-S encoder maps both dates into a common feature space at four scales.
- **Separate temporal evidence for each objective.** Seven temporal operators are defined from the two feature maps: the absolute and signed differences, the feature pair itself, and combinations of these. The Region stream and the Boundary stream each pick their own operator. The draft studies every ordered pairing on DSIFN-CD and fixes the full descriptor for regions and the absolute-plus-signed difference for boundaries.
- **Differential Region–Boundary Modulation (D-RBM).** Region features pass through bounded residual gating. Boundary features are gated near spatial transitions by combining Sobel gradients with learned edge responses.
- **WARF-FPN decoder.** A Weighted Adaptive Receptive Field Feature Pyramid Network decodes the Region stream, weighting dilated convolutions according to the input and fusing scales with learned weights.
- **Training-only boundary supervision.** The Boundary stream predicts a band around every change contour, made by dilating and eroding the reference mask, with a cross-entropy plus Dice loss. Its gradients reach the shared encoder. At inference the Boundary stream and side heads are removed, and the change map comes from the Region path alone.

## How it is tested

- **Benchmarks:** DSIFN-CD and SYSU-CD (land-cover change), WHU-CD and LEVIR-CD+ (building change), on 256 × 256 image pairs.
- **Controls for the boundary loss:** no boundary supervision, supervision with gradients blocked at the encoder, and supervision with gradients reaching the encoder, compared on matched seeds.
- **Fair comparison:** the same data splits, threshold selection and metric code for every method, including ChangeMamba and our EE405 model MambaRefine-CD, with three training seeds for the main results.
- **Metrics:** region precision, recall and F1; boundary F1 within a distance tolerance; object-level correspondence; and error in changed area.

## Decisions

- Name the framework ORBIT-Mamba and target IEEE TGRS.
- Keep the EE405 encoder family (visual state-space models), but replace the inference-time refinement of MambaRefine-CD with a boundary stream that exists only during training.
- Publish results on this site after the manuscript is published.

## Over the year-end break (21 – 27 Dec)

The faculty calendar has no teaching this week. The work carried on:

- Revising the ORBIT-Mamba draft.
- Made a short explainer video that walks through the method.

The manuscript is a draft and has not been submitted.

## Next teaching week (week 4, from 28 Dec)

- Finish the revisions.
