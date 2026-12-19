import { useDispatch, useSelector } from "react-redux";
import {
  addContact,
  deleteContact,
  setFilter,
  selectContacts,
  selectFilter,
} from "./redux/contactsSlice";
import ContactForm from "./components/ContactForm";
import Filter from "./components/Filter";
import ContactList from "./components/ContactList";

import "./App.css";

function App() {
  const dispatch = useDispatch();
  const contacts = useSelector(selectContacts);
  const filter = useSelector(selectFilter);

  const handleAddContact = (name, number) => {
    const normalizedName = name.trim();

    const isDuplicate = contacts.some(
      (contact) => contact.name.toLowerCase() === normalizedName.toLowerCase()
    );

    if (isDuplicate) {
      alert(`${normalizedName} is already in contacts.`);
      return false;
    }

    dispatch(addContact(name, number));
    return true;
  };

  const handleDeleteContact = (id) => {
    dispatch(deleteContact(id));
  };

  const handleFilterChange = (value) => {
    dispatch(setFilter(value));
  };

  const visibleContacts = contacts.filter((contact) =>
    contact.name.toLowerCase().includes(filter.trim().toLowerCase())
  );

  return (
    <div>
      <h1>Phonebook</h1>
      <ContactForm onAddContact={handleAddContact} />
      <h2>Contacts</h2>
      <Filter value={filter} onChange={handleFilterChange} />
      <ContactList
        contacts={visibleContacts}
        onDeleteContact={handleDeleteContact}
      />
    </div>
  );
}

export default App;
