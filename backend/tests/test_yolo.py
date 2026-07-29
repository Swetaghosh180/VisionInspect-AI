from ultralytics import YOLO

# Load pretrained model
model = YOLO("yolov8n.pt")

# Image path
image_path = "sample_images/office.jpg"

# Run detection
results = model(image_path)

# Read predictions
for result in results:

    print("\n===== Objects Detected =====")

    if len(result.boxes) == 0:
        print("No objects detected.")

    for box in result.boxes:

        class_id = int(box.cls[0])

        class_name = result.names[class_id]

        confidence = float(box.conf[0])

        x1, y1, x2, y2 = box.xyxy[0]

        print(f"Object      : {class_name}")
        print(f"Confidence  : {confidence:.2f}")
        print(f"BoundingBox : ({x1:.0f}, {y1:.0f}, {x2:.0f}, {y2:.0f})")
        print("-" * 40)