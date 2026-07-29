from ultralytics import YOLO


class YOLODetector:
    def __init__(self):
        print("Loading YOLO model...")
        self.model = YOLO("yolov8n.pt")
        print("YOLO model loaded successfully!")

    def detect_objects(self, image_path):
        results = self.model(image_path)

        detected_objects = []

        for result in results:
            for box in result.boxes:

                class_id = int(box.cls[0])

                class_name = result.names[class_id]

                confidence = float(box.conf[0])

                detected_objects.append(
                    {
                        "name": class_name,
                        "confidence": round(confidence, 2)
                    }
                )

        return detected_objects