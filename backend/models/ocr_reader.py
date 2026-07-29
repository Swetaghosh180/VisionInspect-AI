import easyocr


class OCRReader:

    def __init__(self):
        print("Loading EasyOCR model...")

        self.reader = easyocr.Reader(["en"])

        print("EasyOCR loaded successfully!")

    def extract_text(self, image_path):

        results = self.reader.readtext(image_path)

        extracted_text = []

        for result in results:
            extracted_text.append(result[1])

        return extracted_text