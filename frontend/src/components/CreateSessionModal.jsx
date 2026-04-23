import React, { useState } from 'react';

const CreateSessionModal = ({ isOpen, onClose, onCreate, isCreating = false }) => {
    const [formData, setFormData] = useState({
        topic: '',
        language: 'English',
        date: '',
        time: '',
        duration: 30,
        maxParticipants: 2,
        meetingLink: '',
        isCustomLink: false
    });

    const today = new Date().toLocaleDateString('en-CA'); // YYYY-MM-DD in local time

    if (!isOpen) return null;

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        
        const selectedDateTime = new Date(`${formData.date}T${formData.time}`);
        const now = new Date();

        if (selectedDateTime < now) {
            alert("Cannot create a session in the past. Please choose a future date and time.");
            return;
        }

        onCreate(formData);
    };

    return (
        <div className="modal-overlay">
            <div className="modal-content glass">
                <div className="modal-header">
                    <h2>Create New Session</h2>
                    <button className="close-btn" onClick={onClose}>&times;</button>
                </div>
                
                <form onSubmit={handleSubmit} className="session-form">
                    <div className="form-group">
                        <label>Topic</label>
                        <input 
                            type="text" 
                            name="topic" 
                            value={formData.topic} 
                            onChange={handleChange} 
                            placeholder="e.g. Dealing with Exam Stress" 
                            required 
                        />
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label>Language</label>
                            <select name="language" value={formData.language} onChange={handleChange}>
                                <option value="English">English</option>
                                <option value="Hindi">Hindi</option>
                                <option value="Bengali">Bengali</option>
                                <option value="Spanish">Spanish</option>
                                <option value="Other">Other</option>
                            </select>
                        </div>
                        <div className="form-group">
                            <label>Duration (mins)</label>
                            <input 
                                type="number" 
                                name="duration" 
                                value={formData.duration} 
                                onChange={handleChange} 
                                min="10" 
                                max="120" 
                                required 
                            />
                        </div>
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label>Max Participants (2-4)</label>
                            <input 
                                type="number" 
                                name="maxParticipants" 
                                value={formData.maxParticipants} 
                                onChange={handleChange} 
                                min="2" 
                                max="4" 
                                required 
                            />
                        </div>
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label>Date</label>
                            <input 
                                type="date" 
                                name="date" 
                                value={formData.date} 
                                onChange={handleChange} 
                                min={today}
                                required 
                            />
                        </div>
                        <div className="form-group">
                            <label>Time</label>
                            <input 
                                type="time" 
                                name="time" 
                                value={formData.time} 
                                onChange={handleChange} 
                                required 
                            />
                        </div>
                    </div>

                    <div className="form-group checkbox-group">
                        <label className="checkbox-label">
                            <input 
                                type="checkbox" 
                                name="isCustomLink" 
                                checked={formData.isCustomLink} 
                                onChange={handleChange} 
                            />
                            I want to provide my own meeting link
                        </label>
                    </div>

                    {formData.isCustomLink && (
                        <div className="form-group">
                            <label>Meeting Link</label>
                            <input 
                                type="url" 
                                name="meetingLink" 
                                value={formData.meetingLink} 
                                onChange={handleChange} 
                                placeholder="https://..." 
                                required={formData.isCustomLink} 
                            />
                        </div>
                    )}

                    <button 
                        type="submit" 
                        className="submit-btn" 
                        id="create-session-submit"
                        disabled={isCreating}
                    >
                        {isCreating ? 'Creating...' : 'Create Session'}
                    </button>
                </form>
            </div>

            <style jsx>{`
                .modal-overlay {
                    position: fixed;
                    top: 0;
                    left: 0;
                    right: 0;
                    bottom: 0;
                    background: rgba(0, 0, 0, 0.4);
                    backdrop-filter: blur(4px);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    z-index: 1000;
                    padding: 1rem;
                }
                .modal-content {
                    width: 100%;
                    max-width: 500px;
                    border-radius: 32px;
                    padding: 2rem;
                    box-shadow: var(--shadow-xl);
                }
                .modal-header {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    margin-bottom: 2rem;
                }
                .modal-header h2 {
                    font-size: 1.5rem;
                    font-weight: 800;
                }
                .close-btn {
                    background: none;
                    border: none;
                    font-size: 2rem;
                    cursor: pointer;
                    color: var(--neutral-600);
                }
                .session-form {
                    display: flex;
                    flex-direction: column;
                    gap: 1.25rem;
                }
                .form-group {
                    display: flex;
                    flex-direction: column;
                    gap: 0.5rem;
                }
                .form-row {
                    display: grid;
                    grid-template-columns: 1fr 1fr;
                    gap: 1rem;
                }
                label {
                    font-size: 0.9rem;
                    font-weight: 700;
                    color: var(--neutral-800);
                }
                input, select {
                    padding: 0.8rem 1rem;
                    border-radius: 14px;
                    border: 1px solid var(--neutral-200);
                    background: rgba(255, 255, 255, 0.5);
                    font-size: 1rem;
                }
                input:focus {
                    outline: none;
                    border-color: var(--primary);
                }
                .checkbox-group {
                    flex-direction: row;
                    align-items: center;
                }
                .checkbox-label {
                    display: flex;
                    align-items: center;
                    gap: 0.5rem;
                    font-weight: 500;
                    cursor: pointer;
                }
                .submit-btn {
                    margin-top: 1rem;
                    padding: 1rem;
                    border-radius: 16px;
                    border: none;
                    background: var(--primary);
                    color: white;
                    font-weight: 700;
                    font-size: 1.1rem;
                    cursor: pointer;
                    transition: all 0.3s ease;
                }
                .submit-btn:hover {
                    background: var(--secondary);
                    transform: translateY(-2px);
                    box-shadow: var(--shadow-lg);
                }
            `}</style>
        </div>
    );
};

export default CreateSessionModal;
