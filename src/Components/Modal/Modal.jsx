import React, { useEffect, useState, forwardRef, useImperativeHandle, useRef } from "react";
import "./Modal.scss";

function Modal({ onAdded, onEdited }, ref) {
  const [isOpen, setIsOpen] = useState(false);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [contactNumber, setContactNumber] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [serverError, setServerError] = useState("");
  const [contactsSnapshot, setContactsSnapshot] = useState([]);
  const [emailTouched, setEmailTouched] = useState(false);
  const [contactTouched, setContactTouched] = useState(false);
  const [triedSubmit, setTriedSubmit] = useState(false);
  const [mode, setMode] = useState("add"); // 'add' | 'edit'
  const [editingId, setEditingId] = useState(null);
  const initialValuesRef = useRef({ fullName: "", email: "", contactNumber: "" });

  useEffect(() => {
    if (!isOpen) return;
    let isCancelled = false;
    // Only load contacts list when adding (for id computation)
    if (mode === "add") {
      fetch("http://localhost:3001/contacts")
        .then((res) => {
          if (!res.ok) throw new Error("Failed to load contacts");
          return res.json();
        })
        .then((data) => {
          if (!isCancelled) setContactsSnapshot(Array.isArray(data) ? data : []);
        })
        .catch(() => {
          // Non-blocking: we can still submit with a fallback id strategy
          if (!isCancelled) setContactsSnapshot([]);
        });
    }
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        handleClose();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      isCancelled = true;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, mode]);

  const handleOpen = () => {
    setMode("add");
    setIsOpen(true);
  };

  const resetForm = () => {
    setFullName("");
    setEmail("");
    setContactNumber("");
    setServerError("");
    setEmailTouched(false);
    setContactTouched(false);
    setTriedSubmit(false);
    setEditingId(null);
    initialValuesRef.current = { fullName: "", email: "", contactNumber: "" };
  };

  const handleClose = () => {
    setIsOpen(false);
    resetForm();
  };

  const isValidEmail = (value) => {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailPattern.test(value.trim());
  };

  const isValidContactNumber = (value) => {
    const trimmed = String(value).trim();
    return /^\d{11}$/.test(trimmed);
  };

  const computeNextId = () => {
    if (!Array.isArray(contactsSnapshot) || contactsSnapshot.length === 0) {
      return "0001";
    }
    let maxNumeric = 0;
    for (const c of contactsSnapshot) {
      const raw = String(c.id ?? "");
      const parsed = parseInt(raw.replace(/\D/g, ""), 10);
      if (!Number.isNaN(parsed)) {
        if (parsed > maxNumeric) maxNumeric = parsed;
      }
    }
    const next = maxNumeric + 1;
    const padded = String(next).padStart(4, "0");
    return padded;
  };

  // Expose open methods to parent via ref
  useImperativeHandle(ref, () => ({
    openForAdd: () => {
      setMode("add");
      resetForm();
      setIsOpen(true);
    },
    openForEdit: (contact) => {
      setMode("edit");
      setEditingId(contact?.id ?? null);
      const name = contact?.name ?? "";
      const emailAddr = contact?.email ?? "";
      const number = contact?.contactNumber ?? "";
      setFullName(name);
      setEmail(emailAddr);
      setContactNumber(number);
      setServerError("");
      setEmailTouched(false);
      setContactTouched(false);
      setTriedSubmit(false);
      initialValuesRef.current = { fullName: name, email: emailAddr, contactNumber: number };
      setIsOpen(true);
    },
  }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setTriedSubmit(true);
    const emailOk = isValidEmail(email);
    const contactOk = isValidContactNumber(contactNumber);
    if (!emailOk || !contactOk) {
      return;
    }
    setIsSubmitting(true);
    setServerError("");
    try {
      if (mode === "add") {
        const newContact = {
          id: computeNextId(),
          name: fullName.trim(),
          contactNumber: contactNumber.trim(),
          email: email.trim(),
        };
        const res = await fetch("http://localhost:3001/contacts", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(newContact),
        });
        if (!res.ok) throw new Error("Failed to save contact");
        handleClose();
        if (typeof onAdded === "function") onAdded();
      } else {
        const updatedContact = {
          name: fullName.trim(),
          contactNumber: contactNumber.trim(),
          email: email.trim(),
        };
        const res = await fetch(
          `http://localhost:3001/contacts/${encodeURIComponent(editingId)}`,
          {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(updatedContact),
          }
        );
        if (!res.ok) throw new Error("Failed to update contact");
        handleClose();
        if (typeof onEdited === "function") onEdited();
      }
    } catch (err) {
      setServerError("Could not save contact. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const hasUserChanges =
    mode === "edit"
      ? (
          String(fullName).trim() !== String(initialValuesRef.current.fullName || "").trim() ||
          String(email).trim() !== String(initialValuesRef.current.email || "").trim() ||
          String(contactNumber).trim() !== String(initialValuesRef.current.contactNumber || "").trim()
        )
      : true;

  return (
    <>
      <button
        className="btn-add fw-bold mt-20 text-white py-2 px-4 mt-3 rounded-5"
        onClick={handleOpen}
      >
        Add New Costumer
      </button>

      {isOpen && (
        <div className="modal-overlay" onClick={handleClose}>
          <div className="custom-modal" onClick={(e) => e.stopPropagation()}>
            <div className="custom-modal-header">
              <button className="custom-btn-x" onClick={handleClose} aria-label="Close">
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <form noValidate onSubmit={handleSubmit}>
              <div className="custom-modal-body">
                {serverError && <div className="custom-error-msg">{serverError}</div>}
                <div className="custom-form-control">
                  <label htmlFor="fullName" style={{ fontWeight: "bold"}}>Name</label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    autoFocus
                  />
                </div>
                <div className="custom-form-control">
                  <label htmlFor="contactNumber" style={{ fontWeight: "bold"}}>Contact Number</label>
                  <input
                    id="contactNumber"
                    name="contactNumber"
                    type="tel"
                    inputMode="numeric"
                    value={contactNumber}
                    onChange={(e) => {
                      const val = e.target.value;
                      setContactNumber(val);
                      setContactTouched(true);
                    }}
                    onBlur={() => setContactTouched(true)}
                    className={(!/^\d*$/.test(contactNumber) || !isValidContactNumber(contactNumber)) && (contactTouched || triedSubmit) ? "input-invalid" : ""}
                  />
                  {(!/^\d*$/.test(contactNumber) || !isValidContactNumber(contactNumber)) && (contactTouched || triedSubmit) && (
                    <div className="field-error">Please enter a valid contact number</div>
                  )}
                </div>
                <div className="custom-form-control">
                  <label htmlFor="email" style={{ fontWeight: "bold"}}>Email Address</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      const val = e.target.value;
                      setEmail(val);
                      if (val.length > 0) setEmailTouched(true);
                    }}
                    onBlur={() => setEmailTouched(true)}
                    className={!isValidEmail(email) && (emailTouched || triedSubmit) ? "input-invalid" : ""}
                  />
                  {!isValidEmail(email) && (emailTouched || triedSubmit) && (
                    <div className="field-error">Please enter your email address</div>
                  )}
                </div>
                <div className="custom-modal-footer">
                <button type="button" className="modal-btn modal-btn-cancel" onClick={handleClose}>
                  Cancel
                </button>
                <button
                  type="submit"
                  className="modal-btn modal-btn-save"
                  disabled={
                    !isValidEmail(email) ||
                    !isValidContactNumber(contactNumber) ||
                    isSubmitting ||
                    (mode === "edit" && !hasUserChanges)
                  }
                >
                  {isSubmitting ? (mode === "edit" ? "Saving..." : "Adding...") : (mode === "edit" ? "Save Changes" : "Add Contacts")}
                </button>
              </div>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}

export default forwardRef(Modal);
