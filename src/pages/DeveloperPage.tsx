import React from 'react';
import { ArrowLeft, Mail, Phone, Users } from 'lucide-react';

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
                                        <div className="rounded-full overflow-hidden h-16 w-16 flex items-center justify-center">
                                            {/* <span className="text-xl font-bold text-primary">JD</span> */}
                                            <img src="./khv_sameera.jpg" alt="kvh_sameera" className='object-cover object-bottom h-16 w-16' />
                                        </div>
                                        <div>
                                            <h3 className="text-lg font-semibold text-neutral-800">KHV Sameera</h3>
                                            <p className="text-primary font-medium">Superviser</p>
                                            <p className="text-sm text-neutral-600">MSc. in Information Technology Management</p>
                                        </div>
                                    </div>
                                    <p className="text-neutral-600 text-sm leading-relaxed">
                                        Specialized in React development and UI/UX design. Responsible for the frontend
                                        architecture and user experience of the KASCO system.
                                    </p>
                                    <div className="flex flex-wrap gap-2 mt-3">
                                        <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs">React</span>
                                        <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs">TypeScript</span>
                                        <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs">UI/UX</span>
                                    </div>
                                </div>

                                {/* Developer 2 */}
                                <div className="bg-neutral-50 rounded-lg p-6 border border-neutral-200">
                                    <div className="flex items-center gap-4 mb-4">
                                        <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center overflow-hidden ">
                                            {/* <span className="text-xl font-bold text-secondary">JS</span> */}
                                            <img src="./kdu_rashmika.jpg" alt="kdu_rashmika" />
                                        </div>
                                        <div>
                                            <h3 className="text-lg font-semibold text-neutral-800">KDU Rashmika
                                            </h3>
                                            <p className="text-green-700 font-medium">Frontend Developer</p>
                                            <p className="text-sm text-neutral-600">BSc. Software Engineering (Hons)</p>
                                        </div>
                                    </div>
                                    <p className="text-neutral-600 text-sm leading-relaxed">
                                        Expert in system architecture and data management. Focused on building scalable
                                        solutions and optimizing application performance.
                                    </p>
                                    <div className="flex flex-wrap gap-2 mt-3">
                                        <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs">Node.js</span>
                                        <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs">Database</span>
                                        <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs">API</span>
                                    </div>
                                </div>

                                {/* Developer 3 */}
                                <div className="bg-neutral-50 rounded-lg p-6 border border-neutral-200">
                                    <div className="flex items-center gap-4 mb-4">
                                        <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center">
                                            <span className="text-xl font-bold text-accent">AB</span>
                                        </div>
                                        <div>
                                            <h3 className="text-lg font-semibold text-neutral-800">Sankha Kuruppu</h3>
                                            <p className="text-accent font-medium">Full Stack Developer</p>
                                            <p className="text-sm text-neutral-600">BSc Computer Science (Hons)</p>
                                        </div>
                                    </div>
                                    <p className="text-neutral-600 text-sm leading-relaxed">
                                        Versatile developer with expertise in both frontend and backend technologies.
                                        Contributed to the PDF generation and filtering features.
                                    </p>
                                    <div className="flex flex-wrap gap-2 mt-3">
                                        <span className="px-2 py-1 bg-accent/20 text-accent rounded text-xs">Full Stack</span>
                                        <span className="px-2 py-1 bg-accent/20 text-accent rounded text-xs">PDF Gen</span>
                                        <span className="px-2 py-1 bg-accent/20 text-accent rounded text-xs">Testing</span>
                                    </div>
                                </div>

                                {/* Developer 4 */}
                                <div className="bg-neutral-50 rounded-lg p-6 border border-neutral-200">
                                    <div className="flex items-center gap-4 mb-4">
                                        <div className="w-16 h-16 bg-warning/20 rounded-full flex items-center justify-center">
                                            <span className="text-xl font-bold text-warning">MJ</span>
                                        </div>
                                        <div>
                                            <h3 className="text-lg font-semibold text-neutral-800">Meditha Dineth</h3>
                                            <p className="text-warning font-medium">Quality Assurance</p>
                                            <p className="text-sm text-neutral-600">BSc Computer Engineering (Hons)</p>
                                        </div>
                                    </div>
                                    <p className="text-neutral-600 text-sm leading-relaxed">
                                        Ensures code quality and system reliability through comprehensive testing.
                                        Also contributed to the responsive design and accessibility features.
                                    </p>
                                    <div className="flex flex-wrap gap-2 mt-3">
                                        <span className="px-2 py-1 bg-orange-100 text-orange-700 rounded text-xs">QA Testing</span>
                                        <span className="px-2 py-1 bg-orange-100 text-orange-700 rounded text-xs">Responsive</span>
                                        <span className="px-2 py-1 bg-orange-100 text-orange-700 rounded text-xs">A11y</span>
                                    </div>
                                </div>
                                {/* Developer 5 */}
                                <div className="bg-neutral-50 rounded-lg p-6 border border-neutral-200">
                                    <div className="flex items-center gap-4 mb-4">
                                        <div className="w-16 h-16 bg-purple-700/20 rounded-full flex items-center justify-center">
                                            <span className="text-xl font-bold text-purple-700">MJ</span>
                                        </div>
                                        <div>
                                            <h3 className="text-lg font-semibold text-neutral-800">Thenujaya Perera</h3>
                                            <p className="text-purple-700 font-medium">Quality Assurance</p>
                                            <p className="text-sm text-neutral-600">BSc Computer Science (Hons)</p>
                                        </div>
                                    </div>
                                    <p className="text-neutral-600 text-sm leading-relaxed">
                                        Ensures code quality and system reliability through comprehensive testing.
                                        Also contributed to the responsive design and accessibility features.
                                    </p>
                                    <div className="flex flex-wrap gap-2 mt-3">
                                        <span className="px-2 py-1 bg-purple-100 text-purple-700 rounded text-xs">QA Testing</span>
                                        <span className="px-2 py-1 bg-purple-100 text-purple-700 rounded text-xs">Responsive</span>
                                        <span className="px-2 py-1 bg-purple-100 text-purple-700 rounded text-xs">A11y</span>
                                    </div>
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
        </div>
    );
};

export default DeveloperPage;
