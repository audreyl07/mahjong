import { useRef } from "react";
import Button from "../ui/Button";

function CameraScanner() {
  const videoRef = useRef(null);

  const startCamera = async () => {
    const stream = await navigator.mediaDevices.getUserMedia({ video: true });
    videoRef.current.srcObject = stream;
  };

  return (
    <div className="mt-6">
      <Button onClick={startCamera}>Start Camera</Button>
      <video ref={videoRef} autoPlay className="mt-4 w-64 rounded" />
    </div>
  );
}

export default CameraScanner;