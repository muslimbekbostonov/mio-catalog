import { useState } from "react";
import Sidebar from "./Components/Sidebar";
import Catalog from "./Pages/Catalog";
import Modal from "./Components/Modal";

export default function App() {
  const [isOpen, setIsOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);

  function openEditModal(item) {
    setEditingItem(item);
    setIsOpen(true);
  }

  function handleCloseModal() {
    setIsOpen(false);
    setEditingItem(null);
  }

  return (
    <div className="flex h-screen w-screen overflow-hidden">
      <div className="w-62 h-full">
        <Sidebar />
      </div>
      <div className="flex-1 h-full overflow-hidden">
        <Catalog
          openModal={() => {
            setEditingItem(null);
            setIsOpen(true);
          }}
          onEdit={openEditModal}
        />
      </div>
      <Modal
        isOpen={isOpen}
        closeModal={handleCloseModal}
        editingItem={editingItem}
      />
    </div>
  );
}
