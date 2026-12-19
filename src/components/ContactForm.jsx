import { useState, useRef, useEffect } from "react";

function ContactForm({ onAddContact }) {
  const [name, setName] = useState("");
  const [number, setNumber] = useState("");
  const nameInputRef = useRef(null);

  useEffect(() => {
    nameInputRef.current.focus();
  }, []);

  const handleSubmit = (event) => {
    event.preventDefault();

    if (onAddContact(name, number)) {
      setName("");
      setNumber("");
      nameInputRef.current.focus();
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <label>
        Name
        <input
          ref={nameInputRef}
          type="text"
          name="name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          pattern="^[a-zA-Zа-яА-ЯіїєґІЇЄҐ]+(([' -][a-zA-Zа-яА-ЯіїєґІЇЄҐ ])?[a-zA-Zа-яА-ЯіїєґІЇЄҐ]*)*$"
          title="Name may contain only letters, apostrophe, dash and spaces."
          required
        />
      </label>

      <label>
        Number
        <input
          type="tel"
          name="number"
          value={number}
          onChange={(event) => setNumber(event.target.value)}
          pattern="\+?\d{1,4}?[-.\s]?\(?\d{1,3}?\)?[-.\s]?\d{1,4}[-.\s]?\d{1,4}[-.\s]?\d{1,9}"
          title="Phone number must be digits and can contain spaces, dashes, parentheses and can start with +"
          required
        />
      </label>

      <button type="submit">Add contact</button>
    </form>
  );
}

export default ContactForm;
