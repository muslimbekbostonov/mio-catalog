import { X, LoaderCircle } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import CloseConfirmModal from "../CloseConfirmModal";

export default function Modal({ isOpen, closeModal, editingItem }) {
  const [saving, setSaving] = useState(false);
  const [toastMsg, setToastMsg] = useState(null);
  const [visible, setVisible] = useState(false);
  const toastTimerRef = useRef(null);
  const [trySubmit, setTrySubmit] = useState(false);
  const [confirmClose, setConfirmClose] = useState(false);
  const [unlimited, setUnlimited] = useState(false);

  const isEditMode = !!editingItem;

  const canSave = false; // o'zing to'ldirasan
  const isDirty = false; // o'zing to'ldirasan

  function resetAll() {
    setTrySubmit(false);
    // maydonlarni reset
  }

  useEffect(() => {
    if (!isOpen) return;
    setConfirmClose(false);
    if (editingItem) {
      // edit mode — maydonlarni to'ldir
    } else {
      resetAll();
    }
  }, [isOpen, editingItem]);

  function showToast(msg) {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    setToastMsg(msg);
    setVisible(true);
    toastTimerRef.current = setTimeout(() => {
      setVisible(false);
      setTimeout(() => setToastMsg(null), 300);
    }, 3000);
  }

  function handleSave() {
    if (saving) return;
    if (!canSave) {
      setTrySubmit(true);
      return;
    }
    setSaving(true);
    setTimeout(() => {
      try {
        // save logic
        setSaving(false);
        closeModal();
        showToast(
          isEditMode ? "Item changed successfully" : "Item posted successfully",
        );
      } catch {
        setSaving(false);
        showToast("Something went wrong. Please try again.");
      }
    }, 1500);
  }

  function tryClose() {
    if (saving) return;
    if (isDirty) {
      setConfirmClose(true);
    } else {
      closeModal();
    }
  }

  return (
    <>
      <div
        onClick={(e) => e.target === e.currentTarget && !saving && tryClose()}
        className={`fixed inset-0 z-50 flex p-6 justify-end transition-all duration-300
          ${isOpen ? "bg-black/40 pointer-events-auto" : "bg-black/0 pointer-events-none"}`}
      >
        <div
          className={`flex flex-col bg-white w-130 rounded-2xl max-h-full transition-all duration-300
            ${isOpen ? "opacity-100 translate-x-0" : "opacity-0 translate-x-12"}`}
        >
          {/* Header */}
          <div className="flex justify-between items-center p-4 shrink-0">
            <h2 className="text-[20px] font-semibold text-[#0B0B0B]">
              {isEditMode ? "Edit item" : "Add new item"}
            </h2>
            <button
              onClick={tryClose}
              disabled={saving}
              className="rounded-full bg-[#0000000D] p-2 hover:bg-[#00000019] transition-colors duration-200"
            >
              <X className="text-[#757575]" size={20} />
            </button>
          </div>

          {/* Main content — o'zing yozasan */}
          <div className="flex-1 overflow-y-auto simple-scroll px-4">
            <div className="flex flex-col justify-between h-full border">
              <div className="flex flex-col gap-2">
                <div>
                    <p>Category name</p>
                    <input type="text" />
                </div>

              </div>
              <div className="flex justify-between py-4">
                <p className="text-[16px] text-[#0B0B0B]">Show on catalog page</p>
                <div
                    onClick={() => setUnlimited(!unlimited)}
                    className={`w-11 h-6 flex items-center rounded-full p-1 cursor-pointer transition-colors duration-200 ${
                      unlimited
                        ? "bg-[#45D16C] active:bg-[#00000033]"
                        : "bg-[#0000000D] active:bg-[#00000033]"
                    }`}
                  >
                    <div
                      className={`w-5 h-5 bg-white rounded-full transform transition-transform duration-200 ${
                        unlimited ? "translate-x-4.5" : "translate-x-0"
                      }`}
                    />
                  </div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="flex justify-end gap-3 p-4 border-t border-[#EDEDED] shrink-0">
            <button
              onClick={tryClose}
              disabled={saving}
              className={`px-6 py-2.5 rounded-xl text-[16px] font-medium transition-colors duration-200
                ${
                  saving
                    ? "bg-[#0000000D] text-[#C5C5C5] cursor-not-allowed"
                    : "bg-[#F4ECFF] text-[#933DFF] hover:bg-[#ecdeff] cursor-pointer"
                }`}
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              className={`px-6 py-2.5 rounded-xl text-[16px] font-medium transition-colors duration-200 min-w-22.5 flex items-center justify-center
                ${
                  canSave && !saving
                    ? "bg-[#A964FF] text-white hover:bg-[#7731D0] cursor-pointer"
                    : "bg-[#0000000D] text-[#C5C5C5] cursor-not-allowed"
                }`}
            >
              {saving ? (
                <LoaderCircle
                  size={20}
                  className="animate-spin text-[#C5C5C5]"
                />
              ) : isEditMode ? (
                "Save"
              ) : (
                "Post"
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Close confirm modal */}
      <CloseConfirmModal
        isOpen={confirmClose}
        onCancel={() => setConfirmClose(false)}
        onConfirm={() => {
          setConfirmClose(false);
          closeModal();
        }}
      />

      {/* Toast */}
      {toastMsg && (
        <div
          className={`fixed flex justify-between items-center gap-10 px-3 border-2 border-[#757575] bg-[#000000D9] rounded-xl py-2 bottom-6 left-1/2 -translate-x-1/2 z-[100]
            transition-all duration-300 ease-out
            ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
        >
          <div className="flex items-center gap-2">
            <img
              src={
                toastMsg === "Item posted successfully" ||
                toastMsg === "Item changed successfully"
                  ? "/src/assets/img/ic_check_filled.svg"
                  : "/src/assets/img/ic_close_filled.svg"
              }
              alt=""
            />
            <p className="text-[#FFFFFF] text-[16px] font-medium whitespace-nowrap">
              {toastMsg}
            </p>
          </div>
          <button
            className="text-[#000000D9] bg-[#FFFFFF] px-3 py-2 rounded-lg text-sm font-medium"
            onClick={() => {
              setVisible(false);
              setTimeout(() => setToastMsg(null), 300);
            }}
          >
            Close
          </button>
        </div>
      )}
    </>
  );
}
