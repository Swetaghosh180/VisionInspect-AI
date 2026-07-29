class SummaryGenerator:

    def generate_summary(self, objects, caption, text):

        summary = []

        summary.append("Objects Detected:")

        if objects:
            for obj in objects:
                summary.append(
                    f"- {obj['name']} ({obj['confidence']:.2f})"
                )
        else:
            summary.append("- No objects detected.")

        summary.append("")
        summary.append("Image Caption:")
        summary.append(caption)

        summary.append("")
        summary.append("Extracted Text:")

        if text:
            for line in text:
                summary.append(f"- {line}")
        else:
            summary.append("- No text found.")

        return "\n".join(summary)