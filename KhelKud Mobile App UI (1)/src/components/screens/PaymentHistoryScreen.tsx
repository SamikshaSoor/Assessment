import { ArrowLeft, IndianRupee, TrendingDown, Calendar, CreditCard, Award } from 'lucide-react';

interface PaymentHistoryScreenProps {
  navigate: (screen: string, data?: any) => void;
  isMember: boolean;
}

export default function PaymentHistoryScreen({ navigate, isMember }: PaymentHistoryScreenProps) {
  const membershipCost = 2999;
  const bookingsMade = 12;
  const avgBookingPrice = 500;
  
  const estimatedNonMemberCost = bookingsMade * avgBookingPrice;
  const actualMemberCost = membershipCost;
  const totalSavings = estimatedNonMemberCost - actualMemberCost;

  const paymentHistory = [
    { id: 1, date: 'Dec 10, 2024', venue: 'Badminton Court A', amount: 0, saved: 500, type: 'Booking' },
    { id: 2, date: 'Dec 08, 2024', venue: 'Tennis Court 2', amount: 0, saved: 600, type: 'Booking' },
    { id: 3, date: 'Dec 05, 2024', venue: 'Football Ground', amount: 0, saved: 800, type: 'Booking' },
    { id: 4, date: 'Dec 01, 2024', venue: 'Swimming Pool', amount: 0, saved: 400, type: 'Booking' },
    { id: 5, date: 'Nov 28, 2024', venue: 'Basketball Court', amount: 0, saved: 450, type: 'Booking' },
  ];

  return (
    <div className="h-full overflow-y-auto bg-[#F5F6F8]" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
      
      {/* Header */}
      <div className="bg-white px-[18px] py-4 flex items-center gap-3 border-b border-[#ECEFF2]">
        <button onClick={() => navigate('profile')} className="p-2 -ml-2">
          <ArrowLeft className="w-6 h-6 text-[#39434F]" />
        </button>
        <h2 className="text-[#39434F] flex-1">Payment History</h2>
      </div>

      <div className="px-[18px] py-6">
        {/* Total Savings Card */}
        {isMember && (
          <div className="bg-gradient-to-br from-[#0A6659] to-[#1E90FF] rounded-[16px] p-6 mb-6 text-white text-center">
            <div className="flex justify-center mb-3">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
                <Award className="w-8 h-8 text-white" />
              </div>
            </div>
            <div className="text-white/90 text-[14px] mb-2">Total Savings with Membership</div>
            <div className="flex items-center justify-center gap-1 mb-1">
              <IndianRupee className="w-7 h-7" />
              <span className="text-[36px] font-semibold">{totalSavings.toLocaleString()}</span>
            </div>
            <div className="text-white/80 text-[13px]">You've saved ₹{totalSavings.toLocaleString()} so far!</div>
          </div>
        )}

        {/* Summary Cards */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          <div className="bg-white rounded-[16px] p-5 border border-[#ECEFF2] text-center">
            <div className="flex justify-center mb-3">
              <div className="w-12 h-12 bg-[#E8F5F1] rounded-full flex items-center justify-center">
                <CreditCard className="w-6 h-6 text-[#0A6659]" />
              </div>
            </div>
            <div className="text-[#718096] text-[13px] mb-1">Membership Cost</div>
            <div className="text-[#39434F] font-semibold flex items-center justify-center gap-1">
              <IndianRupee className="w-4 h-4" />
              <span>{membershipCost.toLocaleString()}</span>
            </div>
          </div>

          <div className="bg-white rounded-[16px] p-5 border border-[#ECEFF2] text-center">
            <div className="flex justify-center mb-3">
              <div className="w-12 h-12 bg-[#E8F5F1] rounded-full flex items-center justify-center">
                <Calendar className="w-6 h-6 text-[#0A6659]" />
              </div>
            </div>
            <div className="text-[#718096] text-[13px] mb-1">Bookings Made</div>
            <div className="text-[#39434F] font-semibold">{bookingsMade}</div>
          </div>
        </div>

        {/* Cost Comparison */}
        {isMember && (
          <div className="bg-white rounded-[16px] p-6 mb-6 border border-[#ECEFF2]">
            <h3 className="text-[#39434F] mb-5 text-center">Cost Comparison</h3>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-4 border-b border-[#ECEFF2]">
                <div>
                  <div className="text-[#718096] text-[13px] mb-1">As Non-Member</div>
                  <div className="text-[#39434F] font-medium">Would have paid</div>
                </div>
                <div className="text-[#39434F] font-semibold flex items-center gap-1">
                  <IndianRupee className="w-5 h-5" />
                  <span>{estimatedNonMemberCost.toLocaleString()}</span>
                </div>
              </div>

              <div className="flex items-center justify-between pb-4 border-b border-[#ECEFF2]">
                <div>
                  <div className="text-[#718096] text-[13px] mb-1">As Member</div>
                  <div className="text-[#0A6659] font-medium">Actually paid</div>
                </div>
                <div className="text-[#0A6659] font-semibold flex items-center gap-1">
                  <IndianRupee className="w-5 h-5" />
                  <span>{actualMemberCost.toLocaleString()}</span>
                </div>
              </div>

              <div className="flex items-center justify-between pt-2">
                <div className="flex items-center gap-2">
                  <TrendingDown className="w-5 h-5 text-[#0A6659]" />
                  <div className="text-[#0A6659] font-semibold">Total Savings</div>
                </div>
                <div className="text-[#0A6659] font-semibold text-[18px] flex items-center gap-1">
                  <IndianRupee className="w-5 h-5" />
                  <span>{totalSavings.toLocaleString()}</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Payment History List */}
        <div className="mb-6">
          <h3 className="text-[#39434F] mb-4">Recent Bookings</h3>
          <div className="space-y-3">
            {paymentHistory.map((payment) => (
              <div key={payment.id} className="bg-white rounded-[16px] p-5 border border-[#ECEFF2]">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <div className="text-[#39434F] font-medium mb-1">{payment.venue}</div>
                    <div className="text-[#718096] text-[13px] flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      {payment.date}
                    </div>
                  </div>
                  <div className="text-right">
                    {isMember ? (
                      <>
                        <div className="text-[#0A6659] font-semibold mb-1">FREE</div>
                        <div className="text-[#718096] text-[12px] line-through flex items-center gap-1">
                          <IndianRupee className="w-3 h-3" />
                          <span>{payment.saved}</span>
                        </div>
                      </>
                    ) : (
                      <div className="text-[#39434F] font-semibold flex items-center gap-1">
                        <IndianRupee className="w-4 h-4" />
                        <span>{payment.saved}</span>
                      </div>
                    )}
                  </div>
                </div>
                {isMember && (
                  <div className="bg-[#E8F5F1] rounded-[10px] px-3 py-2 text-center">
                    <span className="text-[#0A6659] text-[13px] font-medium">
                      Saved ₹{payment.saved} with membership
                    </span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        {!isMember && (
          <div className="flex justify-center">
            <button
              onClick={() => navigate('membership')}
              className="bg-gradient-to-r from-[#0A6659] to-[#1E90FF] text-white px-8 py-4 rounded-[14px] font-medium min-w-[280px]"
            >
              Upgrade to Save More
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
