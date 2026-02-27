import React, { useState, useRef, useEffect } from 'react';
import './ContactForm.css';

const CustomSelect = ({ options, value, onChange, placeholder }) => {
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef(null);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    return (
        <div className="custom-select-container" ref={dropdownRef}>
            <div
                className={`custom-select-control ${isOpen ? 'is-open' : ''}`}
                onClick={() => setIsOpen(!isOpen)}
            >
                <span className="custom-select-value">{value || placeholder}</span>
                <span className="custom-select-indicator">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="6 9 12 15 18 9"></polyline>
                    </svg>
                </span>
            </div>

            {isOpen && (
                <div className="custom-select-menu">
                    {options.map((option, index) => (
                        <div
                            key={index}
                            className={`custom-select-option ${value === option ? 'is-selected' : ''}`}
                            onClick={() => {
                                onChange(option);
                                setIsOpen(false);
                            }}
                        >
                            {option}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

const ContactForm = () => {
    // Form State
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        countryCode: 'IN +91',
        phone: '',
        company: '',
        buildType: 'Web Development',
        budget: '< ₹50,000',
        timeline: 'ASAP',
        details: ''
    });

    const [isSubmitted, setIsSubmitted] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);

    const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

    const handleInputChange = (field, value) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        setError(null);
        try {
            const res = await fetch(`${API_URL}/api/contact`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });
            const data = await res.json();
            if (!res.ok) throw new Error(data.error || 'Submission failed');
            setIsSubmitted(true);
            setFormData({
                fullName: '',
                email: '',
                countryCode: 'IN +91',
                phone: '',
                company: '',
                buildType: 'Web Development',
                budget: '< ₹50,000',
                timeline: 'ASAP',
                details: ''
            });
            setTimeout(() => setIsSubmitted(false), 5000);
        } catch (err) {
            setError(err.message);
        } finally {
            setIsLoading(false);
        }
    };

    const buildOptions = [
        "Web Development",
        "App Development",
        "AI Agents Implementation",
        "UI/UX Design Concept",
        "Custom Enterprise Software",
        "Not Exactly Sure Yet"
    ];

    const budgetOptions = [
        "< ₹50,000",
        "₹50,000 - ₹1 Lakh",
        "₹1 Lakh - ₹5 Lakhs",
        "₹5 Lakhs - ₹10 Lakhs",
        "₹10 Lakhs - ₹20 Lakhs",
        "₹20 Lakhs - ₹50 Lakhs",
        "₹50 Lakhs +",
        "Not sure yet"
    ];

    const timelineOptions = [
        "ASAP",
        "1-3 Months",
        "3-6 Months",
        "6+ Months"
    ];

    const countryCodeOptions = [
        "IN +91",
        "US +1",
        "UK +44",
        "DE +49",
        "AE +971"
    ];

    return (
        <form className="custom-contact-form" onSubmit={handleSubmit}>

            {/* Section 01 */}
            <div className="form-section-header">01. Your Details</div>

            <div className="form-row">
                <div className="form-group">
                    <label className="form-label">Full Name</label>
                    <input
                        type="text"
                        className="form-input"
                        placeholder="John Doe"
                        value={formData.fullName}
                        onChange={(e) => handleInputChange('fullName', e.target.value)}
                        required
                    />
                </div>
                <div className="form-group">
                    <label className="form-label">Business Email</label>
                    <input
                        type="email"
                        className="form-input"
                        placeholder="john@company.com"
                        value={formData.email}
                        onChange={(e) => handleInputChange('email', e.target.value)}
                        required
                    />
                </div>
            </div>

            <div className="form-row">
                <div className="form-group">
                    <label className="form-label">Phone Number</label>
                    <div className="phone-input-group">
                        <div style={{ width: '120px' }}>
                            <CustomSelect
                                options={countryCodeOptions}
                                value={formData.countryCode}
                                onChange={(val) => handleInputChange('countryCode', val)}
                            />
                        </div>
                        <input
                            type="tel"
                            className="form-input"
                            style={{ flex: 1 }}
                            placeholder="98765 43210"
                            value={formData.phone}
                            onChange={(e) => handleInputChange('phone', e.target.value)}
                        />
                    </div>
                </div>
                <div className="form-group">
                    <label className="form-label">Company Name</label>
                    <input
                        type="text"
                        className="form-input"
                        placeholder="Acme Inc."
                        value={formData.company}
                        onChange={(e) => handleInputChange('company', e.target.value)}
                    />
                </div>
            </div>

            <div style={{ height: '32px' }}></div>

            {/* Section 02 */}
            <div className="form-section-header">02. Project Scope</div>

            <div className="form-row">
                <div className="form-group">
                    <label className="form-label">What are you looking to build?</label>
                    <CustomSelect
                        options={buildOptions}
                        value={formData.buildType}
                        onChange={(val) => handleInputChange('buildType', val)}
                    />
                </div>
            </div>

            <div className="form-row">
                <div className="form-group">
                    <label className="form-label">Estimated Budget</label>
                    <CustomSelect
                        options={budgetOptions}
                        value={formData.budget}
                        onChange={(val) => handleInputChange('budget', val)}
                    />
                </div>
                <div className="form-group">
                    <label className="form-label">Timeline</label>
                    <CustomSelect
                        options={timelineOptions}
                        value={formData.timeline}
                        onChange={(val) => handleInputChange('timeline', val)}
                    />
                </div>
            </div>

            <div className="form-row">
                <div className="form-group">
                    <label className="form-label">Project Details</label>
                    <textarea
                        className="form-textarea"
                        placeholder="Tell us about your goals, challenges, and vision..."
                        value={formData.details}
                        onChange={(e) => handleInputChange('details', e.target.value)}
                        required
                    ></textarea>
                </div>
            </div>

            {error && (
                <div className="form-error-message">
                    Something went wrong: {error}. Please try again.
                </div>
            )}

            <button type="submit" className="form-submit-btn" disabled={isLoading}>
                {isLoading ? "Submitting..." : isSubmitted ? "Request Submitted Successfully!" : "Submit Request"}
            </button>

            <div className="form-privacy-disclaimer">
                By submitting this form, you agree to our privacy policy. We typically respond within 24 hours.
            </div>

        </form>
    );
};

export default ContactForm;
