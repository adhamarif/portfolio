---
order: 3
title: Pneumonia Prediction
headline: A small neural network matched a much larger one at spotting pneumonia in chest X-rays.
summary: Spots signs of pneumonia in chest X-rays. A small CNN matched a much larger pretrained model.
date: July 2023
team: Individual project
tools: Python, TensorFlow, Keras, Pandas
code: https://github.com/adhamarif/pneumonia-prediction
visual: score
---

## The problem

Can a model tell a healthy chest X-ray from one showing pneumonia, and does it need to be a large model to do it well?

## What I did

- Worked with 5,856 X-rays from 2,790 patients.
- Split the data by patient, not by image, so the same person never appeared in both training and validation.
- Built a compact CNN and compared it with a pretrained DenseNet121.

## The result

| Model | Parameters | Validation accuracy | Validation AUC |
| --- | --- | --- | --- |
| My CNN | 0.9 million | 96.0% | 0.99 |
| DenseNet121 | 7.1 million | 95.9% | 0.99 |

Both were scored on 809 validation images. This is a study project, not a medical tool.

## What I learned

The simpler model is the better choice when hardware is limited. Splitting by patient matters, because otherwise the scores can look better than they are.
