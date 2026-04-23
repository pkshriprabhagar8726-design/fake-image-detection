# Fake Image Detection Demo

This folder contains a simple web page for selecting multiple images and classifying them as "real" or "fake." The current demo uses a browser-side heuristic to show how the upload and prediction flow works.

## Files

- `index.html` — main web page
- `styles.css` — page styling
- `script.js` — image upload and prediction logic
- `fake_detection_colab.ipynb` — Google Colab notebook for training a CNN model

## How to use

1. Open `index.html` in a browser.
2. Click `Upload Images` and select one or more image files.
3. Click `Train & Predict` to run the demo classification.

## Training a Real Model

Use the `fake_detection_colab.ipynb` notebook in Google Colab to train a Convolutional Neural Network (CNN) on image data. The notebook includes:

- Synthetic data generation (replace with real datasets)
- CNN model building and training
- Model evaluation and saving
- Conversion to TensorFlow.js for web integration

### Collaborating with Friends

1. Upload `fake_detection_colab.ipynb` to Google Drive.
2. Share the file with your friends (give edit access).
3. Open it in Google Colab and work together in real-time.
4. Each person can experiment with different parts (e.g., data preprocessing, model architecture).

## File extensions

- `.html` — web page file
- `.css` — stylesheet file
- `.js` — JavaScript script file
- `.ipynb` — Jupyter notebook (for Colab)

## Notes

- This is a front-end demo. It does not train a real deep learning model.
- For a real model, use the Colab notebook to train and then integrate with TensorFlow.js in the web app.
- Model files: `model.json` + `.bin` for TensorFlow.js, or `.h5` for Keras.
