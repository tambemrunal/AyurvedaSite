// Enhanced Home page - rename to Home.jsx
import { useTranslation } from "react-i18next";
import { useState, useEffect } from "react";

const Home = () => {
  const { t } = useTranslation();
  const [views] = useState(113);
  const [whatsappNumber, setWhatsappNumber] = useState("");
  const [isVisible, setIsVisible] = useState({});
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible((prev) => ({ ...prev, [entry.target.id]: true }));
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll('[id^="animate-"]').forEach((el) => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'ज्ञानेश आयुर्वेद व पंचकर्म केंद्र',
          text: 'Check out Dnyanesh Ayurved & Panchakarma Centre',
          url: window.location.href
        });
      } catch (err) {
        console.log('Error sharing:', err);
      }
    }
  };

  const handleDownloadApp = () => {
    alert('App download will be available soon!');
  };

  const handleWhatsappShare = () => {
    const url = `https://wa.me/+91${whatsappNumber}?text=${encodeURIComponent(window.location.href)}`;
    window.open(url, '_blank');
  };

  const handleCopyPhone = (phone) => {
    navigator.clipboard.writeText(phone);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const services = [
    { icon: "fa-spa", title: "पंचकर्म उपचार", desc: "Traditional Panchakarma Therapy" },
    { icon: "fa-leaf", title: "हर्बल औषधे", desc: "Pure Herbal Medicines" },
    { icon: "fa-user-md", title: "तज्ञ सल्ला", desc: "Expert Consultation" },
    { icon: "fa-heartbeat", title: "रोग निदान", desc: "Disease Diagnosis & Treatment" }
  ];

  const testimonials = [
    { name: "राज कुमार", text: "उत्तम उपचार आणि सेवा. खूप समाधान वाटले!", rating: 5 },
    { name: "प्रिया शर्मा", text: "डॉक्टर खूप अनुभवी आहेत. मला खूप फायदा झाला.", rating: 5 },
    { name: "संजय पाटील", text: "पंचकर्म उपचारानंतर खूप बरे वाटते!", rating: 5 }
  ];

  const workingHours = [
    { day: "सोमवार - शनिवार", time: "10:00 AM - 8:00 PM" },
    { day: "रविवार", time: "10:00 AM - 2:00 PM" }
  ];

  return (
    <div className="page-wrapper min-h-screen bg-linear-to-br from-green-50 to-teal-50 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-32 h-32 bg-green-200 rounded-full mix-blend-multiply filter blur-xl opacity-30"></div>
        <div className="absolute top-40 right-10 w-32 h-32 bg-teal-200 rounded-full mix-blend-multiply filter blur-xl opacity-30"></div>
        <div className="absolute bottom-20 left-1/2 w-32 h-32 bg-green-300 rounded-full mix-blend-multiply filter blur-xl opacity-30"></div>
      </div>

      {/* Decorative Corners */}
      <div className="corner absolute top-0 left-0 z-10">
        <div className="w-20 h-20 bg-green-600 opacity-20 rounded-br-3xl"></div>
        <div className="w-16 h-16 bg-teal-600 opacity-15 mt-2 rounded-br-2xl"></div>
      </div>

      {/* Views Counter */}
      <div className="absolute top-4 right-4 bg-white shadow-lg rounded-full px-6 py-3 flex items-center gap-2 text-gray-700 font-semibold z-20">
        <i className="fas fa-eye text-green-600 animate-pulse"></i>
        Views: <b className="text-green-700">{views}</b>
      </div>

      {/* Upper Section */}
      <div className="upper pt-20 pb-10 relative z-10">
        <div className="container mx-auto px-4 max-w-6xl">
          {/* Profile */}
          <div id="animate-profile" className={`flex justify-center mb-8 transition-all duration-1000 ${isVisible['animate-profile'] ? 'opacity-100 scale-100' : 'opacity-0 scale-75'}`}>
            <div className="relative group">
              <img 
                className="w-48 h-48 rounded-full object-cover border-8 border-white shadow-2xl ring-4 ring-green-500 group-hover:ring-8 transition-all duration-500"
                src="http://admin.softspectra.co/storage/galeryImages/1743177833.png"
                alt="Profile"
              />
              <div className="absolute inset-0 rounded-full bg-linear-to-tr from-green-500/20 to-teal-500/20"></div>
              <div className="absolute -bottom-2 -right-2 w-16 h-16 bg-green-600 rounded-full flex items-center justify-center shadow-xl border-4 border-white">
                <i className="fas fa-check text-white text-2xl"></i>
              </div>
            </div>
          </div>

          {/* Info */}
          <div id="animate-info" className={`text-center transition-all duration-1000 delay-200 ${isVisible['animate-info'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <h1 className="text-4xl md:text-5xl font-bold text-green-700 mb-4">
              ज्ञानेश आयुर्वेद व पंचकर्म केंद्र (दिघी)
            </h1>
            
            <div className="h-1 w-32 mx-auto bg-linear-to-r from-green-500 via-teal-500 to-green-500 rounded-full mb-6"></div>
            
            <div className="text-xl text-gray-700 mb-6">
              <span className="font-semibold">अनुराधा देशमुख एम.डी.(आयुर्वेद)</span>
              <span className="block mt-2 text-sm text-gray-600 italic">(संचालक)</span>
            </div>

            {/* Stats */}
            <div className="flex justify-center gap-8 mb-8 flex-wrap">
              <div className="text-center">
                <div className="text-3xl font-bold text-green-700">15+</div>
                <div className="text-sm text-gray-600">वर्षांचा अनुभव</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-teal-700">5000+</div>
                <div className="text-sm text-gray-600">समाधानी रुग्ण</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-700">100%</div>
                <div className="text-sm text-gray-600">नैसर्गिक उपचार</div>
              </div>
            </div>

            {/* Contact Buttons */}
            <div className="flex justify-center gap-4 flex-wrap">
              <a href="tel:8850316740" className="w-14 h-14 flex items-center justify-center bg-green-600 text-white rounded-full shadow-lg hover:scale-110 hover:rotate-12 transition-all duration-300">
                <i className="fas fa-phone fa-flip-horizontal text-xl"></i>
              </a>
              <a href="https://wa.me/+918850316740" target="_blank" rel="noopener noreferrer" className="w-14 h-14 flex items-center justify-center bg-green-500 text-white rounded-full shadow-lg hover:scale-110 hover:rotate-12 transition-all duration-300">
                <i className="fab fa-whatsapp text-xl"></i>
              </a>
              <div className="relative group">
                <button className="w-14 h-14 flex items-center justify-center bg-red-600 text-white rounded-full shadow-lg hover:scale-110 hover:rotate-12 transition-all duration-300">
                  <i className="fas fa-map-marker-alt text-xl"></i>
                </button>
                <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2 bg-white shadow-xl rounded-lg p-3 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 whitespace-nowrap z-10">
                  <a href="https://maps.app.goo.gl/Jy27dycjNpQ3kgWx6" target="_blank" rel="noopener noreferrer" className="text-green-700 font-semibold">
                    📍 Pune
                  </a>
                </div>
              </div>
              <a href="mailto:anuradhadeshmukh19@gmail.com" target="_blank" rel="noopener noreferrer" className="w-14 h-14 flex items-center justify-center bg-blue-600 text-white rounded-full shadow-lg hover:scale-110 hover:rotate-12 transition-all duration-300">
                <i className="fas fa-envelope text-xl"></i>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Services */}
      <div id="animate-services" className={`py-16 px-4 relative z-10 transition-all duration-1000 ${isVisible['animate-services'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-green-700 mb-12">आमच्या सेवा</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <div key={index} className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
                <div className="w-16 h-16 mx-auto mb-4 bg-green-100 rounded-full flex items-center justify-center">
                  <i className={`fas ${service.icon} text-3xl text-green-600`}></i>
                </div>
                <h3 className="text-xl font-bold text-gray-800 text-center mb-2">{service.title}</h3>
                <p className="text-gray-600 text-center text-sm">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Lower Section */}
      <div className="bg-white rounded-t-3xl shadow-2xl mt-10 relative z-10">
        <div className="container mx-auto px-4 py-10 max-w-4xl">
          <h2 className="text-3xl font-bold text-center text-green-700 mb-8 flex items-center justify-center gap-3">
            <i className="fas fa-address-book"></i>
            संपर्क माहिती
          </h2>

          {/* Contact Cards */}
          <div id="animate-contact" className={`space-y-6 mb-10 transition-all duration-1000 ${isVisible['animate-contact'] ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
            {/* Phone */}
            <div className="flex items-center gap-6 p-5 bg-linear-to-r from-green-50 to-teal-50 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <div className="shrink-0">
                <a href="tel:8850316740" className="w-16 h-16 flex items-center justify-center bg-linear-to-br from-green-600 to-green-700 text-white rounded-xl shadow-lg hover:scale-110 transition-transform duration-300">
                  <i className="fas fa-phone fa-flip-horizontal text-2xl"></i>
                </a>
              </div>
              <div className="flex-1 flex items-center justify-between flex-wrap gap-2">
                <div>
                  <a href="tel:8850316740" className="text-lg font-bold text-green-700">8850316740</a>
                  <span className="text-gray-600 mx-2">/</span>
                  <a href="tel:9920494821" className="text-lg font-bold text-green-700">9920494821</a>
                </div>
                <button onClick={() => handleCopyPhone('8850316740')} className="px-3 py-1 bg-green-600 text-white rounded-lg hover:bg-green-700 text-sm">
                  {copied ? <i className="fas fa-check"></i> : <i className="fas fa-copy"></i>}
                </button>
              </div>
            </div>

            {/* Address */}
            <div className="flex items-center gap-6 p-5 bg-linear-to-r from-red-50 to-orange-50 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <div className="shrink-0">
                <a href="https://maps.app.goo.gl/Jy27dycjNpQ3kgWx6" target="_blank" rel="noopener noreferrer" className="w-16 h-16 flex items-center justify-center bg-linear-to-br from-red-600 to-red-700 text-white rounded-xl shadow-lg hover:scale-110 transition-transform duration-300">
                  <i className="fas fa-map-marker-alt text-2xl"></i>
                </a>
              </div>
              <div className="flex-1">
                <a href="https://maps.app.goo.gl/Jy27dycjNpQ3kgWx6" target="_blank" rel="noopener noreferrer" className="text-gray-700 hover:text-gray-900">
                  मुक्तिधाम कॉम्प्लेक्स, भारत पेट्रोल पंपाजवळ, परांडे नगर, आळंदी रोड, दिघी, पुणे -411015
                </a>
              </div>
            </div>

            {/* Email */}
            <div className="flex items-center gap-6 p-5 bg-linear-to-r from-blue-50 to-indigo-50 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <div className="shrink-0">
                <a href="mailto:anuradhadeshmukh19@gmail.com" className="w-16 h-16 flex items-center justify-center bg-linear-to-br from-blue-600 to-blue-700 text-white rounded-xl shadow-lg hover:scale-110 transition-transform duration-300">
                  <i className="fas fa-envelope text-2xl"></i>
                </a>
              </div>
              <div className="flex-1">
                <a href="mailto:anuradhadeshmukh19@gmail.com" className="text-blue-700 font-semibold break-all">
                  anuradhadeshmukh19@gmail.com
                </a>
              </div>
            </div>

            {/* Website */}
            <div className="flex items-center gap-6 p-5 bg-linear-to-r from-purple-50 to-pink-50 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <div className="shrink-0">
                <a href="https://softspectra.co/webapp/dnyanesh-ayurved-and-panchakarma-centre" target="_blank" rel="noopener noreferrer" className="w-16 h-16 flex items-center justify-center bg-linear-to-br from-purple-600 to-purple-700 text-white rounded-xl shadow-lg hover:scale-110 transition-transform duration-300">
                  <i className="fas fa-globe text-2xl"></i>
                </a>
              </div>
              <div className="flex-1">
                <a href="https://softspectra.co/webapp/dnyanesh-ayurved-and-panchakarma-centre" target="_blank" rel="noopener noreferrer" className="text-purple-700 font-semibold break-all text-sm">
                  https://softspectra.co/webapp/dnyanesh-ayurved-and-panchakarma-centre
                </a>
              </div>
            </div>
          </div>

          {/* Working Hours */}
          <div id="animate-hours" className={`mb-10 bg-linear-to-r from-amber-50 to-yellow-50 rounded-2xl p-8 shadow-lg transition-all duration-1000 ${isVisible['animate-hours'] ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
            <h3 className="text-2xl font-bold text-center text-amber-800 mb-6 flex items-center justify-center gap-3">
              <i className="fas fa-clock"></i>
              कार्य वेळ
            </h3>
            <div className="space-y-4">
              {workingHours.map((item, index) => (
                <div key={index} className="flex justify-between items-center bg-white rounded-xl p-4 shadow-md">
                  <span className="font-semibold text-gray-700">{item.day}</span>
                  <span className="text-green-700 font-bold flex items-center gap-2">
                    <i className="fas fa-business-time"></i>
                    {item.time}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Testimonials */}
          <div id="animate-testimonials" className={`mb-10 transition-all duration-1000 ${isVisible['animate-testimonials'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <h3 className="text-2xl font-bold text-center text-green-700 mb-6 flex items-center justify-center gap-3">
              <i className="fas fa-star"></i>
              रुग्णांचे अनुभव
            </h3>
            <div className="grid md:grid-cols-3 gap-6">
              {testimonials.map((testimonial, index) => (
                <div key={index} className="bg-linear-to-br from-green-50 to-teal-50 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
                  <div className="flex justify-center mb-3">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <i key={i} className="fas fa-star text-yellow-500"></i>
                    ))}
                  </div>
                  <p className="text-gray-700 text-center mb-4 italic">"{testimonial.text}"</p>
                  <p className="text-green-700 font-bold text-center">- {testimonial.name}</p>
                </div>
              ))}
            </div>
          </div>

          {/* WhatsApp Share */}
          <div className="bg-linear-to-r from-green-100 to-teal-100 rounded-2xl p-8 mb-8 shadow-lg border-2 border-green-300">
            <h3 className="text-xl font-bold text-center text-green-700 mb-4 flex items-center justify-center gap-2">
              <i className="fab fa-whatsapp text-2xl"></i>
              व्हाट्सअॅप वर शेअर करा
            </h3>
            <div className="flex flex-col md:flex-row gap-4 items-center justify-center">
              <div className="flex items-center bg-white rounded-lg shadow-md overflow-hidden flex-1 max-w-md">
                <label className="px-4 py-3 bg-green-600 text-white font-semibold">+91</label>
                <input 
                  type="text"
                  placeholder="मोबाईल नंबर प्रविष्ट करा"
                  maxLength="10"
                  value={whatsappNumber}
                  onChange={(e) => setWhatsappNumber(e.target.value.replace(/[^0-9]/g, ''))}
                  className="px-4 py-3 flex-1 outline-none"
                />
              </div>
              <button 
                onClick={handleWhatsappShare}
                disabled={whatsappNumber.length !== 10}
                className="bg-green-600 hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white font-bold py-3 px-6 rounded-lg shadow-lg flex items-center gap-2 transition-all duration-300 hover:scale-105">
                <i className="fab fa-whatsapp text-xl"></i>
                Share on WhatsApp
              </button>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-4 justify-center mb-8">
            <button onClick={handleDownloadApp} className="bg-white hover:bg-linear-to-r hover:from-green-600 hover:to-teal-600 text-green-700 hover:text-white font-bold py-4 px-8 rounded-xl shadow-lg flex items-center gap-3 transition-all duration-300 hover:scale-105 border-2 border-green-600">
              <i className="fas fa-download text-xl"></i>
              Download App
            </button>
            <button onClick={handleShare} className="bg-white hover:bg-linear-to-r hover:from-blue-600 hover:to-indigo-600 text-blue-700 hover:text-white font-bold py-4 px-8 rounded-xl shadow-lg flex items-center gap-3 transition-all duration-300 hover:scale-105 border-2 border-blue-600">
              <i className="fas fa-share-alt text-xl"></i>
              Share
            </button>
          </div>

          {/* CTA Banner */}
          <div className="bg-linear-to-r from-green-600 to-teal-600 rounded-2xl p-8 text-white text-center shadow-2xl mb-8">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">आजच अपॉईंटमेंट बुक करा!</h3>
            <p className="mb-6 text-green-50">तज्ञ आयुर्वेदिक सल्ला आणि उपचारासाठी आजच संपर्क साधा</p>
            <div className="flex gap-4 justify-center flex-wrap">
              <a href="tel:8850316740" className="bg-white text-green-700 px-8 py-3 rounded-xl font-bold hover:bg-green-50 transition-all duration-300 hover:scale-105 flex items-center gap-2 shadow-lg">
                <i className="fas fa-phone"></i>
                आता कॉल करा
              </a>
              <a href="https://wa.me/+918850316740" target="_blank" rel="noopener noreferrer" className="bg-green-800 text-white px-8 py-3 rounded-xl font-bold hover:bg-green-900 transition-all duration-300 hover:scale-105 flex items-center gap-2 shadow-lg">
                <i className="fab fa-whatsapp"></i>
                WhatsApp करा
              </a>
            </div>
          </div>

          {/* Social */}
          <div className="flex justify-center gap-6 mb-8">
            <a href="https://wa.me/+918850316740" target="_blank" rel="noopener noreferrer" className="w-16 h-16 flex items-center justify-center bg-linear-to-br from-green-500 to-green-600 text-white rounded-full shadow-xl hover:scale-110 hover:rotate-12 transition-all duration-300">
              <i className="fab fa-whatsapp text-3xl"></i>
            </a>
            <a href="https://instagram.com/dhurv_clinic" target="_blank" rel="noopener noreferrer" className="w-16 h-16 flex items-center justify-center bg-linear-to-br from-pink-500 to-purple-600 text-white rounded-full shadow-xl hover:scale-110 hover:rotate-12 transition-all duration-300">
              <i className="fab fa-instagram text-3xl"></i>
            </a>
          </div>

          {/* Footer */}
          <div className="text-center text-gray-600 text-sm border-t pt-6">
            <p className="mb-2">
              <i className="fas fa-leaf text-green-600"></i> 
              <span className="mx-2">100% नैसर्गिक आयुर्वेदिक उपचार</span>
              <i className="fas fa-leaf text-green-600"></i>
            </p>
            <p className="text-xs text-gray-500">
              © 2025 ज्ञानेश आयुर्वेद व पंचकर्म केंद्र. सर्व हक्क राखीव.
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Corners */}
      <div className="absolute bottom-0 right-0 z-10">
        <div className="w-20 h-20 bg-teal-600 opacity-20 rounded-tl-3xl"></div>
        <div className="w-16 h-16 bg-green-600 opacity-15 mt-2 rounded-tl-2xl"></div>
      </div>

      {/* Floating WhatsApp */}
      <a href="https://wa.me/+918850316740" target="_blank" rel="noopener noreferrer" className="fixed bottom-6 right-6 w-16 h-16 bg-green-500 hover:bg-green-600 text-white rounded-full shadow-2xl flex items-center justify-center z-50 animate-bounce hover:scale-110 transition-transform duration-300">
        <i className="fab fa-whatsapp text-3xl"></i>
      </a>
    </div>
  );
};

export default Home;
