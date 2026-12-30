---
order: 2
title: Face Recognition
headline: A webcam app that marks each face as known or unknown, using two different neural networks.
summary: Finds faces in live video and marks each one as known or unknown, using a CNN and an autoencoder.
timeline: October 2023 to February 2024
tools: Python, PyTorch, OpenCV, scikit-learn
code: https://github.com/adhamarif/face-recognition
visual: face
---

## The problem

Recognising the people a model was trained on is only half the task. It also has to notice when a face is not one of them.

## What I did

- Collected and cleaned our own face dataset: nine volunteers, 12 labels, with and without glasses.
- Built the autoencoder, my main part: it rebuilds known faces, so a poor rebuild signals a stranger.
- Trained, as a team, a CNN that names the person and rejects low-confidence matches.
- Connected both models to live webcam video.

![Diagram of the autoencoder: input image, encoder, bottleneck, decoder, reconstructed image](/images/autoencoder.webp)

*The autoencoder squeezes a face through a narrow bottleneck, then tries to rebuild it.*

## The result

The CNN reached 99.83% validation accuracy on the 12 labels. The validation photos show the same nine people as the training photos, so this measures recognising them, not strangers.

## What I learned

Data quality came first. Our first collection script saved background objects as faces, so we rewrote the cleaning step before training. More varied photos would be the next improvement.
