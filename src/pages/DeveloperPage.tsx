import React from 'react';
import { ArrowLeft, Mail, Phone, Users } from 'lucide-react';
// import { Link } from 'react-router-dom';
interface DeveloperPageProps {
    onBack: () => void;
}

const DeveloperPage: React.FC<DeveloperPageProps> = ({ onBack }) => {
    return (
        <div className="min-h-screen bg-background overflow-y-auto">
            <div className="max-w-4xl mx-auto p-6">
                {/* Header */}
                <div className="mb-8">
                    <button
                        onClick={onBack}
                        className="flex items-center gap-2 text-neutral-600 hover:text-primary transition-colors mb-6"
                    >
                        <ArrowLeft size={20} />
                        <span className="font-medium">Back to Home</span>
                    </button>
                </div>

                {/* Main Content */}
                <div className="bg-white rounded-lg shadow-lg max-h-[calc(100vh-120px)] overflow-y-auto">
                    {/* Hero Section */}
                    <div className="bg-gradient-to-r from-primary to-secondary p-8 text-white text-center">
                        <div className="w-20 h-20 mx-auto mb-4 bg-white/20 rounded-full flex items-center justify-center">
                            <Users size={32} />
                        </div>
                        <h1 className="text-3xl font-bold mb-2">Development Team</h1>
                        <p className="text-white/90">Faculty of Computing - KDU</p>
                    </div>

                    {/* Content */}
                    <div className="p-8">
                        {/* About Section */}
                        <div className="mb-8">
                            <h2 className="text-2xl font-semibold mb-4">About the Team</h2>
                            <p className="text-neutral-600 leading-relaxed">
                                The KASCO System was developed by a dedicated team from the Faculty of Computing
                                at General Sir John Kotelawala Defence University. Our mission is to create innovative
                                solutions that enhance academic administration and improve the university experience.
                            </p>
                        </div>

                        {/* Developer Details Section */}
                        <div className="mb-8">
                            <h2 className="text-2xl font-semibold mb-6">Meet the Developers</h2>
                            <div className="grid md:grid-cols-2 gap-6">
                                {/* Developer 1 */}
                                <div className="bg-neutral-50 rounded-lg p-6 border border-neutral-200">
                                    <div className="flex items-center gap-4 mb-4">
                                        <div className="rounded-full overflow-hidden h-16 w-16 flex items-center justify-center bg-primary/10">
                                            <span className="text-xl font-bold text-primary">KS</span>
                                            {/* <img src="./khv_sameera.jpg" alt="kvh_sameera" className='object-cover object-bottom h-16 w-16' /> */}
                                        </div>
                                        <div>
                                            <a href="https://foc.kdu.ac.lk/computer_science/mr-khv-sameera/" target='_blank' className='hover:underline'><h3 className="text-lg font-semibold text-neutral-800">KHV Sameera </h3></a>
                                            <p className="text-primary font-medium">Superviser</p>
                                            <p className="text-sm text-neutral-600">MSc. in Information Technology Management</p>
                                        </div>
                                    </div>
                                    <p className="text-neutral-600 text-sm leading-relaxed text-j">
                                        Specialized in full-stack development and UI/UX design. Responsible for the architecture of the KASCO system.
                                    </p>
                                    {/* <div className="flex flex-wrap gap-2 mt-3">
                                        <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs">Java</span>
                                        <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs">Spring-boot</span>
                                    </div> */}
                                </div>

                                {/* Developer 2 */}
                                <div className="bg-neutral-50 rounded-lg p-6 border border-neutral-200">
                                    <div className="flex items-center gap-4 mb-4">
                                        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center overflow-hidden ">
                                            <span className="text-xl font-bold text-green-700">KR</span>
                                            {/* <img src="./kdu_rashmika.jpg" alt="kdu_rashmika" /> */}
                                        </div>
                                        <div>
                                            <a href="https://github.com/ushanrashmika23" target='_blank' className='hover:underline'><h3 className="text-lg font-semibold text-neutral-800">KDU Rashmika</h3></a>
                                            <p className="text-green-700 font-medium">Frontend Developer</p>
                                            <p className="text-sm text-neutral-600">BSc. Software Engineering (Hons)</p>
                                        </div>
                                    </div>
                                    <p className="text-neutral-600 text-sm leading-relaxed">
                                        Software Engineering undergraduate with expertise in front-end development.
                                        Focuses on building scalable frontend solutions and optimizing KASCO's application performance.
                                    </p>
                                    {/* <div className="flex flex-wrap gap-2 mt-3">
                                        <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs">React</span>
                                        <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs">TypeScript</span>
                                        <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs">API</span>
                                    </div> */}
                                </div>


                                {/* Developer 4 */}
                                <div className="bg-neutral-50 rounded-lg p-6 border border-neutral-200">
                                    <div className="flex items-center gap-4 mb-4">
                                        <div className="w-16 h-16 bg-warning/20 rounded-full flex items-center justify-center">
                                            <span className="text-xl font-bold text-warning">RM</span>
                                        </div>
                                        <div>
                                            <a href="https://github.com/dinethmeditha" target='_blank' className='hover:underline'><h3 className="text-lg font-semibold text-neutral-800">RD Meditha </h3></a>
                                            <p className="text-warning font-medium">Hardware Developer</p>
                                            <p className="text-sm text-neutral-600">BSc Computer Engineering (Hons)</p>
                                        </div>
                                    </div>
                                    <p className="text-neutral-600 text-sm leading-relaxed">
                                        Computer Engineering undergraduate developing IoT solutions for the KASCO project.
                                        Built ESP32 lecturer availability system with potentiometer control and Wi-Fi status updates.
                                    </p>
                                    {/* <div className="flex flex-wrap gap-2 mt-3">
                                        <span className="px-2 py-1 bg-orange-100 text-orange-700 rounded text-xs">Arduino</span>
                                        <span className="px-2 py-1 bg-orange-100 text-orange-700 rounded text-xs">ESP-32</span>
                                        <span className="px-2 py-1 bg-orange-100 text-orange-700 rounded text-xs">A11y</span>
                                    </div> */}
                                </div>
                                {/* Developer 3 */}
                                <div className="bg-neutral-50 rounded-lg p-6 border border-neutral-200">
                                    <div className="flex items-center gap-4 mb-4">
                                        <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center">
                                            <span className="text-xl font-bold text-accent">SK</span>
                                        </div>
                                        <div>
                                            <a href="https://github.com/Sankha-Kuruppu" target='_blank' className='hover:underline'><h3 className="text-lg font-semibold text-neutral-800">SM Kuruppu</h3></a>
                                            <p className="text-accent font-medium">Backend Developer</p>
                                            <p className="text-sm text-neutral-600">BSc Computer Science (Hons)</p>
                                        </div>
                                    </div>
                                    <p className="text-neutral-600 text-sm leading-relaxed">
                                        Computer Science undergraduate developing backend systems and API architecture for the KASCO project.
                                        Builds server-side solutions, database management, and API endpoints for real-time data processing.
                                    </p>
                                    {/* <div className="flex flex-wrap gap-2 mt-3">
                                        <span className="px-2 py-1 bg-accent/10 text-accent rounded text-xs">Java</span>
                                        <span className="px-2 py-1 bg-accent/20 text-accent rounded text-xs">PDF Gen</span>
                                        <span className="px-2 py-1 bg-accent/20 text-accent rounded text-xs">Testing</span>
                                    </div> */}
                                </div>
                                {/* Developer 5 */}
                                <div className="bg-neutral-50 rounded-lg p-6 border border-neutral-200">
                                    <div className="flex items-center gap-4 mb-4">
                                        <div className="w-16 h-16 bg-purple-700/20 rounded-full flex items-center justify-center">
                                            <span className="text-xl font-bold text-purple-700">SP</span>
                                        </div>
                                        <div>
                                            <a href="https://github.com/ThenujayaPerera" target='_blank' className='hover:underline'><h3 className="text-lg font-semibold text-neutral-800">SST Perera</h3></a>
                                            <p className="text-purple-700 font-medium">Backend Developer</p>
                                            <p className="text-sm text-neutral-600">BSc Computer Science (Hons)</p>
                                        </div>
                                    </div>
                                    <p className="text-neutral-600 text-sm leading-relaxed">
                                        Undergraduate studying Computer Science with focus on software development and system design.
                                        Contributes to KASCO project through programming, testing, and technical documentation.
                                    </p>
                                    {/* <div className="flex flex-wrap gap-2 mt-3">
                                        <span className="px-2 py-1 bg-purple-100 text-purple-700 rounded text-xs">Java</span>
                                        <span className="px-2 py-1 bg-purple-100 text-purple-700 rounded text-xs">Responsive</span>
                                        <span className="px-2 py-1 bg-purple-100 text-purple-700 rounded text-xs">A11y</span>
                                    </div> */}
                                </div>
                            </div>
                        </div>

                        {/* Contact Cards */}
                        <div className="mb-8">
                            <h2 className="text-2xl font-semibold mb-6">Get in Touch</h2>
                            <div className="grid md:grid-cols-2 gap-4">
                                <div className="flex items-center gap-4 p-4 border border-neutral-200 rounded-lg hover:border-primary/30 transition-colors">
                                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                                        <Mail size={24} className="text-primary" />
                                    </div>
                                    <div>
                                        <h3 className="font-semibold">Email</h3>
                                        <a href="mailto:viraj.s@kdu.ac.lk" className="text-primary hover:underline">
                                            viraj.s@kdu.ac.lk
                                        </a>
                                    </div>
                                </div>

                                <div className="flex items-center gap-4 p-4 border border-neutral-200 rounded-lg hover:border-primary/30 transition-colors">
                                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                                        <Phone size={24} className="text-primary" />
                                    </div>
                                    <div>
                                        <h3 className="font-semibold">Phone</h3>
                                        <a href="tel:+94775816789" className="text-primary hover:underline">
                                            +94 77 581 6789
                                        </a>
                                    </div>
                                </div>

                            </div>
                        </div>

                        {/* Feedback Section */}
                        <div className="mb-8">
                            <h2 className="text-2xl font-semibold mb-4">Feedback & Support</h2>
                            <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
                                <p className="text-blue-800 mb-4">
                                    We value your feedback! Help us improve the KASCO Timetable System.
                                </p>
                                {/* <div className="flex gap-4">
                                    <a
                                        href="mailto:kasco@kdu.ac.lk?subject=KASCO Feedback"
                                        className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-primary-dark transition-colors"
                                    >
                                        Send Feedback
                                    </a>
                                    <a
                                        href="mailto:kasco@kdu.ac.lk?subject=KASCO Support"
                                        className="bg-white text-primary border border-primary px-6 py-2 rounded-lg hover:bg-primary/5 transition-colors"
                                    >
                                        Get Support
                                    </a>
                                </div> */}
                            </div>
                        </div>


                    </div>
                </div>
            </div>
        </div >
    );
};

export default DeveloperPage;
