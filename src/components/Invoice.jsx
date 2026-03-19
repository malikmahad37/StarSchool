import React, { useState } from 'react';

const Invoice = ({ student, onClose, isEmbedded = false }) => {
    const [activeReceipt, setActiveReceipt] = useState(null);

    const handlePrint = () => {
        window.print();
    };

    if (!student) return null;

    const content = (
        <div
            className={isEmbedded ? "invoice-container" : "modal invoice-container"}
            style={{ maxWidth: '800px', backgroundColor: '#fff', color: '#000', margin: isEmbedded ? '0 auto' : undefined }}
        >
            {/* Hide these buttons when printing via CSS */}
            <div className="flex-between no-print" style={{ marginBottom: '20px' }}>
                <h2>{activeReceipt ? 'Specific Payment Receipt' : 'Complete Fee Profile'}</h2>
                <div className="flex-gap">
                    {activeReceipt && (
                        <button className="btn-green" onClick={() => setActiveReceipt(null)}>Back to Full History</button>
                    )}
                    <button className="btn-blue" onClick={handlePrint}>Print Invoice</button>
                    {!isEmbedded && <button className="btn-danger" onClick={onClose}>Close</button>}
                </div>
            </div>

            <div className="invoice-header" style={{ textAlign: 'center', marginBottom: '30px', borderBottom: '2px solid #333', paddingBottom: '10px' }}>
                <h1 style={{ fontSize: '2.5rem', margin: '0', color: '#111' }}>The Star School</h1>
                <p style={{ margin: '5px 0 0 0', fontSize: '1.2rem', color: '#555' }}>Official Fee Receipt</p>
            </div>

            <div className="invoice-details flex-between" style={{ marginBottom: '30px', alignItems: 'flex-start' }}>
                <div>
                    <p><strong>Student Name:</strong> {student.name}</p>
                    <p><strong>Class:</strong> {student.studentClass}</p>
                    <p><strong>Father's Name:</strong> {student.father}</p>
                    <p><strong>Phone:</strong> {student.phone}</p>
                </div>
                <div style={{ textAlign: 'right' }}>
                    {student.childPhoto && (
                        <img
                            src={student.childPhoto}
                            alt={student.name}
                            style={{ width: '100px', height: '100px', objectFit: 'cover', border: '1px solid #ccc', borderRadius: '4px' }}
                        />
                    )}
                    <p style={{ marginTop: '10px' }}><strong>Date:</strong> {new Date().toLocaleDateString()}</p>
                </div>
            </div>

            {!activeReceipt ? (
                <div className="invoice-payments">
                    <h3>Recent Transactions History</h3>
                    <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '10px' }}>
                        <thead>
                            <tr style={{ backgroundColor: '#f4f4f4', color: '#000' }}>
                                <th style={{ border: '1px solid #ddd', padding: '8px' }}>Date</th>
                                <th style={{ border: '1px solid #ddd', padding: '8px' }}>Month</th>
                                <th style={{ border: '1px solid #ddd', padding: '8px' }}>Components</th>
                                <th style={{ border: '1px solid #ddd', padding: '8px' }}>Total Paid</th>
                                <th className="no-print" style={{ border: '1px solid #ddd', padding: '8px' }}>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {student.monthsPaid && student.monthsPaid.length > 0 ? (
                                student.monthsPaid.map((payment, idx) => (
                                    <tr key={idx} style={{ color: '#000' }}>
                                        <td style={{ border: '1px solid #ddd', padding: '8px' }}>{payment.date}</td>
                                        <td style={{ border: '1px solid #ddd', padding: '8px' }}>{payment.month}</td>
                                        <td style={{ border: '1px solid #ddd', padding: '8px', fontSize: '0.9rem' }}>
                                            Tuition: Rs {payment.feeAmount || 0} <br />
                                            Funds: Rs {payment.paperFunds || 0} <br />
                                            Charges: Rs {payment.resourceCharges || 0}
                                        </td>
                                        <td style={{ border: '1px solid #ddd', padding: '8px', fontWeight: 'bold' }}>Rs {payment.totalPaidThisTime || 0}</td>
                                        <td className="no-print" style={{ border: '1px solid #ddd', padding: '8px', textAlign: 'center' }}>
                                            <button className="btn-blue" style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem' }} onClick={() => setActiveReceipt(payment)}>Generate Receipt</button>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="5" style={{ border: '1px solid #ddd', padding: '8px', textAlign: 'center', color: '#000' }}>No payments recorded yet.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            ) : (
                <div className="invoice-payments" style={{ border: '2px dashed #ccc', padding: '20px', borderRadius: '8px', marginTop: '20px' }}>
                    <h3 style={{ textAlign: 'center', marginBottom: '20px', textDecoration: 'underline' }}>Payment Receipt: {activeReceipt.month}</h3>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.1rem', marginBottom: '10px' }}>
                        <span><strong>Payment Date:</strong> {activeReceipt.date}</span>
                        <span><strong>For Month:</strong> {activeReceipt.month}</span>
                    </div>
                    <hr style={{ margin: '15px 0' }} />
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                        <span>Tuition Fee Received:</span>
                        <span>Rs {activeReceipt.feeAmount || 0}</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                        <span>Paper Funds Received:</span>
                        <span>Rs {activeReceipt.paperFunds || 0}</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                        <span>Resource Charges Received:</span>
                        <span>Rs {activeReceipt.resourceCharges || 0}</span>
                    </div>
                    <hr style={{ margin: '15px 0' }} />
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.3rem', fontWeight: 'bold' }}>
                        <span>Total Paid This Transaction:</span>
                        <span>Rs {activeReceipt.totalPaidThisTime || 0}</span>
                    </div>
                </div>
            )}

            <div className="invoice-summary flex-between" style={{ marginTop: '40px', borderTop: '2px solid #333', paddingTop: '20px' }}>
                <div>
                    <p><em>* Keep this receipt for your records.</em></p>
                </div>
                <div style={{ textAlign: 'right', fontSize: '1.2rem' }}>
                    <p><strong>Total Required (Base + Extras):</strong> Rs {student.totalFee}</p>
                    <p><strong>Total Amount Paid:</strong> Rs {student.paid}</p>
                    <p style={{ color: student.dues > 0 ? 'red' : 'green', fontSize: '1.4rem' }}>
                        <strong>Pending Dues:</strong> Rs {student.dues}
                    </p>
                </div>
            </div>

        </div>
    );

    if (isEmbedded) return content;

    return (
        <div className="modal-overlay" style={{ zIndex: 1001 }}>
            {content}
        </div>
    );
};

export default Invoice;
