type Props = {
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

function UploadBox({ onChange }: Props) {

    return (

        <div className="upload-box">

            <h2>Upload Image</h2>

            <input
                type="file"
                accept="image/*"
                onChange={(e) => {
                    if (e.target.files) {
                        setSelectedFile(e.target.files[0]);
                    }
                }}
            />

        </div>

    )

}

export default UploadBox;