import { useEffect, useState } from "react";

function ChargeForm({ initialData, onSave, onCancel }) {
  const emptyForm = {
    charge_id: "",
    student_id: "",
    charge_amount: "",
    paid_amount: "",
    date_charged: "",
  };

  const [formData, setFormData] = useState(emptyForm);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialData) {
      setFormData({
        ...initialData,
        charge_amount: initialData.charge_amount.toString(),
        paid_amount: initialData.paid_amount.toString(),
      });
    } else {
      setFormData(emptyForm);
    }
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const validate = () => {
    const newErrors = {};

    const chargeAmount = parseFloat(formData.charge_amount);
    const paidAmount = parseFloat(formData.paid_amount);

    if (!formData.charge_id.trim())
      newErrors.charge_id = "Charge ID is required";

    if (!formData.student_id.trim())
      newErrors.student_id = "Student ID is required";

    if (!formData.date_charged)
      newErrors.date_charged = "Date is required";

    if (isNaN(chargeAmount) || chargeAmount <= 0)
      newErrors.charge_amount = "Charge amount must be greater than 0";

    if (isNaN(paidAmount) || paidAmount < 0)
      newErrors.paid_amount = "Paid amount must be 0 or greater";

    if (!isNaN(chargeAmount) && !isNaN(paidAmount) && paidAmount > chargeAmount)
      newErrors.paid_amount = "Paid amount cannot exceed charge amount";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validate()) return;

    onSave({
      ...formData,
      charge_id: formData.charge_id.trim(),
      student_id: formData.student_id.trim(),
      charge_amount: parseFloat(formData.charge_amount),
      paid_amount: parseFloat(formData.paid_amount),
    });
  };

  const isEditMode = !!initialData;

  return (
    <form onSubmit={handleSubmit} style={{ maxWidth: "400px" }}>
      <div style={{ marginBottom: "12px" }}>
        <label>Charge ID *</label><br />
        <input
          name="charge_id"
          value={formData.charge_id}
          onChange={handleChange}
          disabled={isEditMode}
        />
        <div style={{ color: "red", fontSize: "12px" }}>
          {errors.charge_id}
        </div>
      </div>

      <div style={{ marginBottom: "12px" }}>
        <label>Student ID *</label><br />
        <input
          name="student_id"
          value={formData.student_id}
          onChange={handleChange}
        />
        <div style={{ color: "red", fontSize: "12px" }}>
          {errors.student_id}
        </div>
      </div>

      <div style={{ marginBottom: "12px" }}>
        <label>Charge Amount (MYR) *</label><br />
        <input
          name="charge_amount"
          type="number"
          step="0.01"
          value={formData.charge_amount}
          onChange={handleChange}
        />
        <div style={{ color: "red", fontSize: "12px" }}>
          {errors.charge_amount}
        </div>
      </div>

      <div style={{ marginBottom: "12px" }}>
        <label>Paid Amount (MYR) *</label><br />
        <input
          name="paid_amount"
          type="number"
          step="0.01"
          value={formData.paid_amount}
          onChange={handleChange}
        />
        <div style={{ color: "red", fontSize: "12px" }}>
          {errors.paid_amount}
        </div>
      </div>

      <div style={{ marginBottom: "12px" }}>
        <label>Date Charged *</label><br />
        <input
          name="date_charged"
          type="date"
          value={formData.date_charged}
          onChange={handleChange}
        />
        <div style={{ color: "red", fontSize: "12px" }}>
          {errors.date_charged}
        </div>
      </div>

      <div style={{ marginTop: "15px" }}>
        <button type="submit">
          {isEditMode ? "Update Charge" : "Save Charge"}
        </button>

        <button
          type="button"
          onClick={onCancel}
          style={{ marginLeft: "10px" }}
        >
          Cancel
        </button>
      </div>
    </form>
  );
}

export default ChargeForm;
