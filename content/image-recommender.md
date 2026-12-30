---
order: 1
title: Image Recommender
headline: Give it one picture and it finds the most similar ones among 214,005 images.
summary: Give it one picture and it finds the most similar ones among 214,005 images. MobileNet turns each image into a compact embedding, so finding a match becomes a simple distance calculation.
date: September 2023
team: Two people
tools: Python, TensorFlow, OpenCV, SQLite, t-SNE
code: https://github.com/adhamarif/ImageRecommender
visual: planes
---

## The problem

Comparing images pixel by pixel is too slow for a collection this large. Each picture has to be reduced to something small that still captures what it shows.

## What I did

- Used a pretrained MobileNet to turn every image into 1,024 numbers that describe its content.
- Added a colour histogram, so matches can be ranked by content, by colour or by a mix of both.
- Processed images in batches with saved checkpoints, and stored the file paths in SQLite.

## The result

One search across all 214,005 images took about 5.4 seconds on a personal computer.

![Map of the image collection, with the portrait photos in a separate lilac group on the right](/images/image-clusters.webp)

*A t-SNE map of the collection. The 46,901 portrait photos (lilac) formed their own clear group, although the model was never told which images were faces.*

## What I learned

Generators, batching and a small database made a dataset of this size workable on one machine.
