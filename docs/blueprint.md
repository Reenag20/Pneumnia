# **App Name**: PneumoAssist

## Core Features:

- AI-Powered Image Classification: Utilize a deep learning model to classify chest X-ray images as either 'Normal' or 'Pneumonia' and provide a confidence score.  The AI tool will assist in the classification and notify the user of ambiguous results that may need review.
- Web-Based Prediction Interface: Provide a simple web interface for users to upload X-ray images and view instant predictions with a probability percentage and a clear result message.
- Data Preprocessing Pipeline: Implement a preprocessing pipeline that includes image resizing, normalization, and data augmentation to improve model accuracy and stability.
- Performance Monitoring Dashboard: Display model performance metrics such as accuracy, precision, recall, F1-score, confusion matrix, and ROC curve.
- REST API Endpoint: Deploy a REST API using Flask or FastAPI to serve the model, enabling scalable and production-ready deployment.

## Style Guidelines:

- Primary color: Soft blue (#A7D1F3), evoking trust and clinical precision.
- Background color: Light gray (#F0F4F8), ensuring a clean, non-distracting interface.
- Accent color: Pale orange (#E8B484), to highlight key information without alarming the user.
- Body and headline font: 'Inter', a grotesque-style sans-serif offering a modern, machined look suitable for medical contexts.
- Use simple, clear icons to represent actions and results, maintaining a minimalist aesthetic.
- Maintain a clean, uncluttered layout that emphasizes key data and minimizes distractions.
- Incorporate subtle animations, such as a loading indicator, to provide user feedback without overwhelming the user.