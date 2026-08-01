from reportlab.platypus import SimpleDocTemplate, Paragraph
from reportlab.lib.styles import getSampleStyleSheet


class PDFGenerator:

    def generate(
        self,
        filename,
        objects,
        caption,
        text,
        summary,
        output_path
    ):

        styles = getSampleStyleSheet()

        document = SimpleDocTemplate(output_path)

        story = []

        story.append(
            Paragraph("<b>VisionInspect AI Report</b>", styles["Title"])
        )

        story.append(
            Paragraph(f"<b>Filename:</b> {filename}", styles["Normal"])
        )

        story.append(
            Paragraph("<br/><b>Objects Detected</b>", styles["Heading2"])
        )

        if objects:
            for obj in objects:
                story.append(
                    Paragraph(
                        f"{obj['name']} ({obj['confidence']:.2f})",
                        styles["Normal"]
                    )
                )
        else:
            story.append(
                Paragraph("No objects detected.", styles["Normal"])
            )

        story.append(
            Paragraph("<br/><b>Image Caption</b>", styles["Heading2"])
        )

        story.append(
            Paragraph(caption, styles["Normal"])
        )

        story.append(
            Paragraph("<br/><b>Extracted Text</b>", styles["Heading2"])
        )

        if text:
            for line in text:
                story.append(
                    Paragraph(line, styles["Normal"])
                )
        else:
            story.append(
                Paragraph("No text detected.", styles["Normal"])
            )

        story.append(
            Paragraph("<br/><b>AI Summary</b>", styles["Heading2"])
        )

        story.append(
            Paragraph(summary.replace("\n", "<br/>"), styles["Normal"])
        )

        document.build(story)

        return output_path