import { useEffect, useState } from "react";
import { chargeService } from "./services/chargeService";
import ChargeForm from "./components/ChargeForm";

function App() {
  const [charges, setCharges] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingCharge, setEditingCharge] = useState(null);

  useEffect(() => {
    chargeService.getCharges().then((data) => {
      setCharges(data);
      setLoading(false);
    });
  }, []);

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("en-MY", {
      style: "currency",
      currency: "MYR",
    }).format(amount);
  };

  const handleSaveCharge = (chargeData) => {
    if (editingCharge) {
      chargeService.updateCharge(chargeData).then((updated) => {
        setCharges((prev) =>
          prev.map((c) =>
            c.charge_id === updated.charge_id ? updated : c
          )
        );
        setEditingCharge(null);
        setShowForm(false);
      });
    } else {
      chargeService.addCharge(chargeData).then((saved) => {
        setCharges((prev) => [...prev, saved]);
        setShowForm(false);
      });
    }
  };

  const handleEdit = (charge) => {
    setEditingCharge(charge);
    setShowForm(true);
  };

  const handleDelete = (charge) => {
    const confirmDelete = window.confirm(
      `Are you sure you want to delete charge ${charge.charge_id}? This action cannot be undone.`
    );

    if (!confirmDelete) return;

    chargeService.deleteCharge(charge.charge_id).then(() => {
      setCharges((prev) =>
        prev.filter((c) => c.charge_id !== charge.charge_id)
      );
    });
  };

  const totalOutstanding = charges.reduce(
    (sum, charge) =>
      sum + (charge.charge_amount - charge.paid_amount),
    0
  );

  if (loading) {
    return (
      <div className="container">
        <p>Loading charges...</p>
      </div>
    );
  }

  return (
    <div className="container">
      <h1>Swim School Charge Management</h1>

      <p className="total-outstanding">
        Total Outstanding:{" "}
        <span
          className={
            totalOutstanding > 0 ? "total-outstanding negative" : ""
          }
        >
          {formatCurrency(totalOutstanding)}
        </span>
      </p>

      <button
        className="primary"
        onClick={() => {
          setEditingCharge(null);
          setShowForm(true);
        }}
      >
        Add Charge
      </button>

      <table>
        <thead>
          <tr>
            <th>Charge ID</th>
            <th>Student ID</th>
            <th>Charge Amount</th>
            <th>Paid Amount</th>
            <th>Outstanding</th>
            <th>Date Charged</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {charges.length === 0 ? (
            <tr>
              <td colSpan="7" style={{ textAlign: "center" }}>
                No charges recorded.
              </td>
            </tr>
          ) : (
            charges.map((charge) => {
              const outstanding =
                charge.charge_amount - charge.paid_amount;

              return (
                <tr key={charge.charge_id}>
                  <td>{charge.charge_id}</td>
                  <td>{charge.student_id}</td>
                  <td>{formatCurrency(charge.charge_amount)}</td>
                  <td>{formatCurrency(charge.paid_amount)}</td>
                  <td>
                    <span
                      className={
                        outstanding > 0 ? "outstanding" : ""
                      }
                    >
                      {formatCurrency(outstanding)}
                    </span>
                  </td>
                  <td>{charge.date_charged}</td>
                  <td>
                    <button
                      className="secondary"
                      onClick={() => handleEdit(charge)}
                      style={{ marginRight: "6px" }}
                    >
                      Edit
                    </button>
                    <button
                      className="danger"
                      onClick={() => handleDelete(charge)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              );
            })
          )}
        </tbody>
      </table>

      {showForm && (
        <div className="form-wrapper">
          <h3>
            {editingCharge ? "Edit Charge" : "Add New Charge"}
          </h3>
          <ChargeForm
            initialData={editingCharge}
            onSave={handleSaveCharge}
            onCancel={() => {
              setEditingCharge(null);
              setShowForm(false);
            }}
          />
        </div>
      )}
    </div>
  );
}

export default App;
