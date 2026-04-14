import {useState} from "react"
import "./App.css"

function App() {
  const [file, setFile] = useState(null)
  const [result, setResult] = useState("")
  const [preview, setPreview] = useState(null)

  // Handle file selection
  const handleFileChange = e => {
    const selectedFile = e.target.files[0]
    setFile(selectedFile)

    if (selectedFile) {
      setPreview(URL.createObjectURL(selectedFile))
    }
  }

  // Send image to backend
  const uploadImage = async () => {
    if (!file) {
      alert("Upload image first")
      return
    }

    const formData = new FormData()
    formData.append("file", file)

    setResult("⏳ Processing image...")

    try {
      const res = await fetch("http://127.0.0.1:10000/predict", {
        method: "POST",
        body: formData,
      })

      const data = await res.json()

      if (data.result) {
        setResult(data.result)
      } else if (data.error) {
        setResult("❌ " + data.error)
      } else {
        setResult("⚠️ Unexpected response")
      }

    } catch (err) {
      console.log("Error:", err)
      setResult("❌ Cannot connect to backend")
    }
  }

  return (
    <div className="App">
      <h1>💵 AI Banknote Authentication</h1>

      {/* Upload */}
      <input type="file" onChange={handleFileChange} />

      {/* Button */}
      <button onClick={uploadImage}>Analyze</button>

      {/* Image Preview */}
      {preview && (
        <img src={preview} alt="preview" className="preview-img" />
      )}

      {/* Result */}
      <h2>{result}</h2>
    </div>
  )
}

export default App