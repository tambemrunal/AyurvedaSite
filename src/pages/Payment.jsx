import { useState } from 'react';

const Payment = () => {
  const [copied, setCopied] = useState('');

  // Payment details
  const mobileNumber = '9920494821';
  const accountName = 'Anuradha Vihang Deshmukh';
  const accountNumber = 'XXXXXXXXXXXX'; // Add actual account number
  const ifscCode = 'MAHB0XXXXXX'; // Add actual IFSC code
  const bankName = 'Bank of Maharashtra';
  const bankBranch = 'Wagholi';
  const qrCodeUrl = 'http://admin.softspectra.co/storage/qr/131/1743237889.jpg';

  // UPI ID for payment apps
  const upiId = `${mobileNumber}@ybl`; // You can change this to actual UPI ID

  // Copy to clipboard function
  const copyToClipboard = (text, type) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(type);
      setTimeout(() => setCopied(''), 2000);
    });
  };

  // Copy bank details
  const copyBankDetails = () => {
    const bankDetails = `Account Name: ${accountName}\nAccount Number: ${accountNumber}\nIFSC Code: ${ifscCode}\nBank Name: ${bankName}\nBank Branch: ${bankBranch}`;
    copyToClipboard(bankDetails, 'bank');
  };

  // Payment app handlers
  const handlePhonePePayment = () => {
    // PhonePe UPI deep link
    const phonePeUrl = `phonepe://pay?pa=${upiId}&pn=${encodeURIComponent(accountName)}&cu=INR`;
    window.location.href = phonePeUrl;
    
    // Fallback to web if app not installed
    setTimeout(() => {
      window.open(`https://phon.pe/`, '_blank');
    }, 1500);
  };

  const handleGPayPayment = () => {
    // Google Pay UPI deep link
    const gPayUrl = `tez://upi/pay?pa=${upiId}&pn=${encodeURIComponent(accountName)}&cu=INR`;
    window.location.href = gPayUrl;
    
    // Fallback to web if app not installed
    setTimeout(() => {
      window.open(`https://pay.google.com/`, '_blank');
    }, 1500);
  };

  const handlePaytmPayment = () => {
    // Paytm UPI deep link
    const paytmUrl = `paytmmp://pay?pa=${upiId}&pn=${encodeURIComponent(accountName)}&cu=INR`;
    window.location.href = paytmUrl;
    
    // Fallback to web if app not installed
    setTimeout(() => {
      window.open(`https://paytm.com/`, '_blank');
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-green-50 via-teal-50 to-emerald-50 py-20 px-4 sm:px-6 lg:px-8">
      {/* Animated Background Blobs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-green-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-teal-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-2000"></div>
        <div className="absolute top-40 left-40 w-80 h-80 bg-emerald-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-4000"></div>
      </div>

      <div className="max-w-6xl mx-auto relative">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-block">
            <h1 className="text-4xl md:text-5xl font-bold text-green-800 mb-4">
              Payment Options
            </h1>
            <div className="h-1 w-32 bg-linear-to-r from-green-600 to-teal-600 mx-auto rounded-full"></div>
          </div>
          <p className="mt-4 text-gray-600 text-lg">
            Choose your preferred payment method
          </p>
        </div>

        {/* Mobile Payment Section */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8 border-2 border-green-100">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-2xl font-bold text-green-800">{accountName}</h3>
              <p className="text-gray-600 mt-1">Mobile Number</p>
            </div>
            <div className="text-right">
              <p className="text-3xl font-bold text-green-600">{mobileNumber}</p>
            </div>
          </div>

          {/* Payment App Buttons */}
          <div className="mb-6">
            <h4 className="text-lg font-semibold text-gray-700 mb-4 flex items-center">
              <i className="fas fa-mobile-alt mr-2 text-green-600"></i>
              Pay via UPI Apps
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* PhonePe Button */}
              <button
                onClick={handlePhonePePayment}
                className="group relative overflow-hidden bg-linear-to-r from-purple-600 to-purple-700 text-white rounded-xl p-6 shadow-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-300"
              >
                <div className="absolute inset-0 bg-linear-to-r from-purple-700 to-purple-800 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                <div className="relative flex flex-col items-center">
                  <i className="fas fa-mobile-alt text-4xl mb-3"></i>
                  <span className="text-xl font-bold">PhonePe</span>
                  <span className="text-sm opacity-90 mt-1">Tap to pay</span>
                </div>
              </button>

              {/* Google Pay Button */}
              <button
                onClick={handleGPayPayment}
                className="group relative overflow-hidden bg-linear-to-r from-blue-600 to-blue-700 text-white rounded-xl p-6 shadow-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-300"
              >
                <div className="absolute inset-0 bg-linear-to-r from-blue-700 to-blue-800 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                <div className="relative flex flex-col items-center">
                  <i className="fab fa-google text-4xl mb-3"></i>
                  <span className="text-xl font-bold">Google Pay</span>
                  <span className="text-sm opacity-90 mt-1">Tap to pay</span>
                </div>
              </button>

              {/* Paytm Button */}
              <button
                onClick={handlePaytmPayment}
                className="group relative overflow-hidden bg-linear-to-r from-cyan-600 to-blue-600 text-white rounded-xl p-6 shadow-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-300"
              >
                <div className="absolute inset-0 bg-linear-to-r from-cyan-700 to-blue-700 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                <div className="relative flex flex-col items-center">
                  <i className="fas fa-wallet text-4xl mb-3"></i>
                  <span className="text-xl font-bold">Paytm</span>
                  <span className="text-sm opacity-90 mt-1">Tap to pay</span>
                </div>
              </button>
            </div>
          </div>

          {/* Copy Mobile Number Button */}
          <button
            onClick={() => copyToClipboard(mobileNumber, 'mobile')}
            className="w-full bg-linear-to-r from-green-600 to-teal-600 text-white py-3 px-6 rounded-lg font-semibold hover:from-green-700 hover:to-teal-700 transform hover:scale-[1.02] transition-all duration-300 shadow-md hover:shadow-lg flex items-center justify-center"
          >
            {copied === 'mobile' ? (
              <>
                <i className="fas fa-check mr-2"></i>
                Copied!
              </>
            ) : (
              <>
                <i className="fas fa-copy mr-2"></i>
                Copy Mobile Number
              </>
            )}
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* QR Code Section */}
          <div className="bg-white rounded-2xl shadow-xl p-8 border-2 border-green-100">
            <h3 className="text-2xl font-bold text-green-800 mb-6 flex items-center">
              <i className="fas fa-qrcode mr-3 text-green-600"></i>
              Scan QR Code
            </h3>
            <div className="bg-linear-to-br from-green-50 to-teal-50 rounded-xl p-6 text-center">
              <img
                src={qrCodeUrl}
                alt="Payment QR Code"
                className="w-full max-w-xs mx-auto rounded-lg shadow-lg border-4 border-white"
                onError={(e) => {
                  e.target.src = 'https://via.placeholder.com/300x300?text=QR+Code';
                }}
              />
              <p className="mt-4 text-gray-600 text-sm">
                Scan this QR code with any UPI app to make payment
              </p>
            </div>
          </div>

          {/* Bank Details Section */}
          <div className="bg-white rounded-2xl shadow-xl p-8 border-2 border-green-100">
            <h3 className="text-2xl font-bold text-green-800 mb-6 flex items-center">
              <i className="fas fa-university mr-3 text-green-600"></i>
              Bank Account Details
            </h3>
            <div className="space-y-4">
              <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                <p className="text-sm text-gray-600 font-semibold">Account Name</p>
                <p className="text-lg text-gray-800 font-medium mt-1">{accountName}</p>
              </div>
              
              <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                <p className="text-sm text-gray-600 font-semibold">Account Number</p>
                <p className="text-lg text-gray-800 font-medium mt-1">{accountNumber}</p>
              </div>
              
              <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                <p className="text-sm text-gray-600 font-semibold">IFSC Code</p>
                <p className="text-lg text-gray-800 font-medium mt-1">{ifscCode}</p>
              </div>
              
              <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                <p className="text-sm text-gray-600 font-semibold">Bank Name</p>
                <p className="text-lg text-gray-800 font-medium mt-1">{bankName}</p>
              </div>
              
              <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                <p className="text-sm text-gray-600 font-semibold">Bank Branch</p>
                <p className="text-lg text-gray-800 font-medium mt-1">{bankBranch}</p>
              </div>
            </div>

            <button
              onClick={copyBankDetails}
              className="w-full mt-6 bg-linear-to-r from-green-600 to-teal-600 text-white py-3 px-6 rounded-lg font-semibold hover:from-green-700 hover:to-teal-700 transform hover:scale-[1.02] transition-all duration-300 shadow-md hover:shadow-lg flex items-center justify-center"
            >
              {copied === 'bank' ? (
                <>
                  <i className="fas fa-check mr-2"></i>
                  Copied!
                </>
              ) : (
                <>
                  <i className="fas fa-copy mr-2"></i>
                  Copy Bank Details
                </>
              )}
            </button>
          </div>
        </div>

        {/* Important Note */}
        <div className="mt-8 bg-yellow-50 border-2 border-yellow-200 rounded-xl p-6">
          <div className="flex items-start">
            <i className="fas fa-info-circle text-yellow-600 text-2xl mr-4 mt-1"></i>
            <div>
              <h4 className="text-lg font-bold text-yellow-800 mb-2">Important Note</h4>
              <ul className="text-yellow-700 space-y-1 text-sm">
                <li>• Please ensure you send payment to the correct account details mentioned above.</li>
                <li>• After making payment, please share the transaction screenshot via WhatsApp.</li>
                <li>• For any payment related queries, contact us at {mobileNumber}.</li>
                <li>• If UPI apps don't open automatically, please install them from Play Store/App Store.</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Contact Section */}
        <div className="mt-8 text-center">
          <p className="text-gray-600 mb-4">Need help with payment?</p>
          <a
            href={`tel:${mobileNumber}`}
            className="inline-flex items-center bg-green-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-green-700 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            <i className="fas fa-phone-alt mr-2"></i>
            Call {mobileNumber}
          </a>
        </div>
      </div>
    </div>
  );
};

export default Payment;
