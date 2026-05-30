import React, { useState, useEffect } from 'react';
import { 
  CreditCard, FileText, CheckCircle, AlertCircle, 
  Download, Calendar, Clock, DollarSign
} from 'lucide-react';
import { useOutletContext } from 'react-router-dom';

export default function FeeDetails() {
  const { student } = useOutletContext();
  const [feeData, setFeeData] = useState({
    totalFee: 0,
    concessionApplied: false,
    concessionType: null,
    concessionAmount: 0,
    netPayable: 0,
    paidAmount: 0,
    remainingAmount: 0,
    installments: []
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!student?.id) return;
    fetch(`/api/student-portal/${student.id}/fees`)
      .then(res => res.json())
      .then(data => {
        setFeeData(data.feeData || feeData);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, [student]);

  if (loading) return <div className="p-5">Loading fee details...</div>;

  return (
    <div className="animate-fade-in">
      <div className="card" style={{ marginBottom: '24px' }}>
        <div className="card-header border-b pb-4">
          <div>
            <h2 className="card-title" style={{ fontSize: '1.2rem' }}>Fee & Installment Details</h2>
            <p className="card-subtitle">Academic Year 2023-2024</p>
          </div>
          <button className="btn-login" style={{ width: 'auto', padding: '10px 20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <CreditCard size={18} /> Pay Due Installment
          </button>
        </div>

        {/* Complete Fee Structure Chart requested by User */}
        <div className="grid-3" style={{ marginTop: '24px', marginBottom: '24px' }}>
          <div className="fee-summary-card" style={{ background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.1), rgba(139, 92, 246, 0.05))', border: '1px solid rgba(99, 102, 241, 0.2)' }}>
            <div>
              <span className="fee-label">Total Assigned Fee</span>
              <div className="fee-amount mt-2 pr-4 text-primary-400">Rs {feeData.totalFee.toLocaleString()}</div>
            </div>
            <div className="stat-card-icon" style={{ background: 'rgba(99, 102, 241, 0.2)', color: '#818cf8' }}>
              <FileText size={24} />
            </div>
          </div>

          <div className="fee-summary-card" style={{ background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.1), rgba(5, 150, 105, 0.05))', border: '1px solid rgba(16, 185, 129, 0.2)' }}>
            <div>
              <span className="fee-label">Discounts / Concessions</span>
              <div className="fee-amount mt-2 pr-4 text-success-400">Rs {feeData.concessionAmount.toLocaleString()}</div>
              {feeData.concessionApplied && <span className="badge badge-success mt-2" style={{fontSize: '10px'}}>{feeData.concessionType}</span>}
            </div>
            <div className="stat-card-icon" style={{ background: 'rgba(16, 185, 129, 0.2)', color: '#34d399' }}>
              <DollarSign size={24} />
            </div>
          </div>

          <div className="fee-summary-card" style={{ background: 'linear-gradient(135deg, rgba(245, 158, 11, 0.1), rgba(217, 119, 6, 0.05))', border: '1px solid rgba(245, 158, 11, 0.2)' }}>
            <div>
              <span className="fee-label">Net Payable Amount</span>
              <div className="fee-amount mt-2 pr-4 text-warning-400">Rs {feeData.netPayable.toLocaleString()}</div>
            </div>
            <div className="stat-card-icon" style={{ background: 'rgba(245, 158, 11, 0.2)', color: '#fbbf24' }}>
              <CreditCard size={24} />
            </div>
          </div>
        </div>

        {/* Installment Plan Chart */}
        <div>
          <h3 className="card-title mb-4" style={{ marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Calendar size={18} className="text-primary-400" /> Installment Assignment Chart
          </h3>
          <div className="data-table-wrapper">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Installment No</th>
                  <th>Status</th>
                  <th>Amount (Rs)</th>
                  <th>Due Date</th>
                  <th>Payment Date</th>
                  <th width="100">Actions</th>
                </tr>
              </thead>
              <tbody>
                {feeData.installments.map((inst, index) => (
                  <tr key={index}>
                    <td>
                      <div className="font-medium text-text-primary">Installment # {inst.kist_number}</div>
                    </td>
                    <td>
                      <span className={`badge ${inst.status === 'Paid' ? 'badge-success' : 'badge-warning'}`}>
                        {inst.status === 'Paid' ? <CheckCircle size={12} className="mr-1" /> : <Clock size={12} className="mr-1" />}
                        {inst.status}
                      </span>
                    </td>
                    <td className="font-semibold">Rs {inst.amount.toLocaleString()}</td>
                    <td>
                      <span className={inst.status === 'Pending' && new Date(inst.dueDate) < new Date() ? 'text-danger-400 font-medium' : ''}>
                        {new Date(inst.dueDate).toLocaleDateString()}
                      </span>
                    </td>
                    <td>{inst.paidDate ? new Date(inst.paidDate).toLocaleDateString() : '-'}</td>
                    <td>
                      {inst.status === 'Paid' ? (
                        <button className="badge badge-info cursor-pointer hover:bg-info-400 hover:text-white transition-colors">
                          <Download size={12} className="mr-1" /> Receipt
                        </button>
                      ) : (
                        <button className="badge badge-primary cursor-pointer hover:bg-primary-500 hover:text-white transition-colors">
                          <CreditCard size={12} className="mr-1" /> Pay Now
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
}
