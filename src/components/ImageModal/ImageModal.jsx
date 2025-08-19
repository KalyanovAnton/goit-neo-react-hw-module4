import Modal from "react-modal";

export default function ImageModal({ isOpen, onRequestClose, imageUrl }) {
  return (
    <Modal
      isOpen={isOpen}
      onRequestClose={onRequestClose}
      style={{
        overlay: {
          backgroundColor: "rgba(0, 0, 0, 0.8)",
          zIndex: 1000,
        },
        content: {
          top: "50%",
          left: "50%",
          right: "auto",
          bottom: "auto",
          transform: "translate(-50%, -50%)",
          maxHeight: "95vh",
          maxWidth: "95vw",    
          padding: 0,
          border: "none",
          background: "transparent",
          overflow: "hidden",  
        },
      }}
    >
      {imageUrl && (
        <img
          src={imageUrl}
          alt="Large view"
          style={{ width: "100%", height: "auto", display: "block" }}
        />
      )}
    </Modal>
  );
}
