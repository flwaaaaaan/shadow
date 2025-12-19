import React from 'react';

const Specs: React.FC = () => {
    return (
        <section className="specs-section">
            <div className="container">
                <h2 className="specs-title">Technical Specifications</h2>
                <ul className="specs-list">
                    <li>
                        <strong>Display:</strong> 6.1-inch Super Retina XDR display
                    </li>
                    <li>
                        <strong>Processor:</strong> A15 Bionic chip
                    </li>
                    <li>
                        <strong>Camera:</strong> Dual 12MP camera system
                    </li>
                    <li>
                        <strong>Battery Life:</strong> Up to 20 hours of talk time
                    </li>
                    <li>
                        <strong>Storage Options:</strong> 128GB, 256GB, 512GB
                    </li>
                    <li>
                        <strong>Operating System:</strong> iOS 16
                    </li>
                </ul>
            </div>
        </section>
    );
};

export default Specs;