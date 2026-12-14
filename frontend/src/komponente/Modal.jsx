function Modal({ naslov, naZatvaranje, children }) {
  return (
    <div className="modal-pozadina">
      <div className="modal">
        <div className="modal-zaglavlje">
          <h2>{naslov}</h2>
          <button type="button" className="modal-zatvori" onClick={naZatvaranje} aria-label="Zatvori">
            &times;
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

export default Modal;
