import { useNavigate, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import "../CustomerInfo/CustomerInfo.scss";

function CustomerInfo() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [contact, setContact] = useState(null);
  const [setError] = useState(null);
  const [setIsLoading] = useState(true);

  useEffect(() => {
    if (!id) {
      setError("Missing contact id");
      setIsLoading(false);
      return;
    }
    fetch(`http://localhost:3001/contacts/${encodeURIComponent(id)}`)
      .then((res) => {
        if (!res.ok) throw new Error("Network response was not ok");
        return res.json();
      })
      .then((data) => {
        setContact(data);
      })
      .catch((err) => {
        setError(err.message);
      })
      .finally(() => setIsLoading(false));
  }, [id]);

  const handleGoBack = () => {
    navigate("/homepage", { replace: true });
  };

//   if (isLoading) {
//     return <div className="container mt-5">Loading...</div>;
//   }

//   if (error) {
//     return (
//       <div className="container mt-5">
//         <button className="btn-back" onClick={handleGoBack}>
//           <span className="material-symbols-outlined">arrow_back</span>
//         </button>
//         <div style={{ color: "red" }}>Error: {error}</div>
//       </div>
//     );
//   }

    if (!contact || !contact.id) {
      return (
        <div className="container mt-5">
          <button className="btn-back" onClick={handleGoBack}>
            <span className="material-symbols-outlined">arrow_back</span>
          </button>
          <div>Contact not found.</div>
        </div>
      );
    }

  return (
    <div className="container mt-5">
      <div className="d-flex align-items-center mb-4">
        <button className="btn-back" onClick={handleGoBack}>
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <div>
          <h5 className="customer-title fw-bold me-5">Customer Information</h5>
        </div>
      </div>
      <div className="card me-2">
        <div className="d-flex justify-content-between align-items-center mt-4 ms-5 me-5 mb-4">
          <div>
            <div style={{ fontSize: "small", fontWeight: 400, color: "gray" }}>
              Full Name
            </div>
            <div
              style={{
                fontWeight: "bold",
                color: "black",
                wordBreak: "break-all",
                marginTop: "2px",
              }}
            >
              {contact.name}
            </div>
          </div>

          <div>
            <div style={{ fontSize: "small", fontWeight: 400, color: "gray" }}>
              Email Address
            </div>
            <div
              style={{
                fontWeight: "bold",
                color: "black",
                wordBreak: "break-all",
                marginTop: "2px",
              }}
            >
              {contact.email}
            </div>
          </div>

          <div>
            <div style={{ fontSize: "small", fontWeight: 400, color: "gray" }}>
              Contact Number
            </div>
            <div
              style={{
                fontWeight: "bold",
                color: "black",
                wordBreak: "break-all",
                marginTop: "2px",
              }}
            >
              {contact.contactNumber}
            </div>
          </div>
        </div>
        <div className="container p-5">
          <div className="transaction ps-2 pt-2 pb-1 me-0 ms-0 fw-bold">
            Transaction History
          </div>
          <div>
            <table className="table">
              <thead className="table-titles">
                <tr>
                  <th scope="col" style={{ color: "grey", fontSize: "13px" }}>
                    Date
                  </th>
                  <th scope="col" style={{ color: "grey", fontSize: "13px" }}>
                    Merchant
                  </th>
                  <th scope="col" style={{ color: "grey", fontSize: "13px" }}>
                    Amount
                  </th>
                </tr>
              </thead>
              <tbody style={{ fontSize: "13px" }}>
                <tr>
                  <th scope="row">9/23/2023</th>
                  <td>National Bookstore</td>
                  <td>PHP 5,000.00</td>
                </tr>
                <tr>
                  <th scope="row">7/16/2023</th>
                  <td>Starbucks</td>
                  <td>PHP 1,500.00</td>
                </tr>
                <th>
                <div className="ps-2 pt-2 pb-2 me-0 ms-0 fw-bold fs-6">
                  TOTAL
                </div>
                </th>
                <th></th>
                <th>
                <div className="d-flex justify-content-between fw-bold fs-6">
                    PHP 6,500.00
                </div>
                </th>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CustomerInfo;
