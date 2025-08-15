// Enhanced Gallery System for Hemashe Tents
class EnhancedGallery {
    constructor() {
        this.currentTent = null;
        this.currentView = 0;
        this.isAutoRotating = false;
        this.autoRotateInterval = null;
        this.touchStartX = 0;
        this.touchStartY = 0;
        this.isDragging = false;
        
        this.init();
    }

    init() {
        this.setupGalleryItems();
        this.setupModal();
        this.setupControls();
        this.setupTouchEvents();
        this.setupKeyboardEvents();
    }

    setupGalleryItems() {
        const galleryItems = document.querySelectorAll('.gallery-item');
        galleryItems.forEach((item) => {
            const index = parseInt(item.dataset.tentIndex);
            item.addEventListener('click', () => this.openTentViewer(index));
            
            // Add hover preview
            item.addEventListener('mouseenter', () => this.showPreview(item, index));
            item.addEventListener('mouseleave', () => this.hidePreview(item));
        });
    }

    setupModal() {
        // Create enhanced modal structure
        const modalHTML = `
            <div id="enhancedGalleryModal" class="enhanced-gallery-modal">
                <div class="enhanced-modal-content">
                    <div class="enhanced-modal-header">
                        <h3 id="tentTitle">Tent Viewer</h3>
                        <div class="modal-controls">
                            <button class="control-btn" id="autoRotateBtn" title="Auto Rotate">
                                <i class="fas fa-sync-alt"></i>
                            </button>
                            <button class="control-btn" id="fullscreenBtn" title="Fullscreen">
                                <i class="fas fa-expand"></i>
                            </button>
                            <button class="control-btn" id="closeModalBtn" title="Close">
                                <i class="fas fa-times"></i>
                            </button>
                        </div>
                    </div>
                    <div class="enhanced-modal-body">
                        <div class="tent-viewer-container">
                            <div class="tent-viewer" id="tentViewer">
                                <div class="tent-image-container">
                                    <img id="tentImage" src="" alt="Tent View">
                                </div>
                                <div class="viewer-overlay">
                                    <div class="viewer-info">
                                        <h4 id="tentName"></h4>
                                        <p id="tentDescription"></p>
                                        <div class="tent-specs">
                                            <span class="spec-item">
                                                <i class="fas fa-users"></i>
                                                <span id="tentCapacity"></span>
                                            </span>
                                            <span class="spec-item">
                                                <i class="fas fa-ruler-combined"></i>
                                                <span id="tentSize"></span>
                                            </span>
                                            <span class="spec-item">
                                                <i class="fas fa-weight"></i>
                                                <span id="tentWeight"></span>
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div class="viewer-controls">
                                <button class="nav-btn prev-btn" id="prevViewBtn">
                                    <i class="fas fa-chevron-left"></i>
                                </button>
                                <div class="view-indicators" id="viewIndicators"></div>
                                <button class="nav-btn next-btn" id="nextViewBtn">
                                    <i class="fas fa-chevron-right"></i>
                                </button>
                            </div>
                        </div>
                        <div class="tent-details">
                            <div class="detail-tabs">
                                <button class="tab-btn active" data-tab="overview">Overview</button>
                                <button class="tab-btn" data-tab="specifications">Specifications</button>
                                <button class="tab-btn" data-tab="features">Features</button>
                                <button class="tab-btn" data-tab="setup">Setup Guide</button>
                            </div>
                            <div class="tab-content">
                                <div class="tab-pane active" id="overview">
                                    <div class="overview-content"></div>
                                </div>
                                <div class="tab-pane" id="specifications">
                                    <div class="specs-content"></div>
                                </div>
                                <div class="tab-pane" id="features">
                                    <div class="features-content"></div>
                                </div>
                                <div class="tab-pane" id="setup">
                                    <div class="setup-content"></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        document.body.insertAdjacentHTML('beforeend', modalHTML);
        this.setupModalEvents();
    }

    setupModalEvents() {
        const modal = document.getElementById('enhancedGalleryModal');
        const closeBtn = document.getElementById('closeModalBtn');
        const autoRotateBtn = document.getElementById('autoRotateBtn');
        const fullscreenBtn = document.getElementById('fullscreenBtn');
        const prevBtn = document.getElementById('prevViewBtn');
        const nextBtn = document.getElementById('nextViewBtn');

        closeBtn.addEventListener('click', () => this.closeTentViewer());
        autoRotateBtn.addEventListener('click', () => this.toggleAutoRotate());
        fullscreenBtn.addEventListener('click', () => this.toggleFullscreen());
        prevBtn.addEventListener('click', () => this.previousView());
        nextBtn.addEventListener('click', () => this.nextView());

        // Close on backdrop click
        modal.addEventListener('click', (e) => {
            if (e.target === modal) this.closeTentViewer();
        });

        // Tab switching
        const tabBtns = document.querySelectorAll('.tab-btn');
        tabBtns.forEach(btn => {
            btn.addEventListener('click', () => this.switchTab(btn.dataset.tab));
        });
    }

    setupControls() {
        // Add control buttons to gallery items
        const galleryItems = document.querySelectorAll('.gallery-item');
        galleryItems.forEach((item) => {
            const controlsHTML = `
                <div class="gallery-controls">
                    <button class="gallery-btn view-btn" title="360° View">
                        <i class="fas fa-eye"></i>
                    </button>
                    <button class="gallery-btn info-btn" title="Details">
                        <i class="fas fa-info-circle"></i>
                    </button>
                </div>
            `;
            item.insertAdjacentHTML('beforeend', controlsHTML);
        });
    }

    setupTouchEvents() {
        const tentViewer = document.getElementById('tentViewer');
        
        tentViewer.addEventListener('touchstart', (e) => {
            this.touchStartX = e.touches[0].clientX;
            this.touchStartY = e.touches[0].clientY;
            this.isDragging = true;
        });

        tentViewer.addEventListener('touchmove', (e) => {
            if (!this.isDragging) return;
            
            const touchX = e.touches[0].clientX;
            const deltaX = this.touchStartX - touchX;
            
            if (Math.abs(deltaX) > 50) {
                if (deltaX > 0) {
                    this.nextView();
                } else {
                    this.previousView();
                }
                this.isDragging = false;
            }
        });

        tentViewer.addEventListener('touchend', () => {
            this.isDragging = false;
        });
    }

    setupKeyboardEvents() {
        document.addEventListener('keydown', (e) => {
            if (!document.getElementById('enhancedGalleryModal').classList.contains('active')) return;
            
            switch(e.key) {
                case 'Escape':
                    this.closeTentViewer();
                    break;
                case 'ArrowLeft':
                    this.previousView();
                    break;
                case 'ArrowRight':
                    this.nextView();
                    break;
                case ' ':
                    e.preventDefault();
                    this.toggleAutoRotate();
                    break;
            }
        });
    }

    showPreview(item, index) {
        const tent = this.getTentData(index);
        if (!tent) return;

        const previewHTML = `
            <div class="gallery-preview">
                <div class="preview-image">
                    <img src="${tent.images[0]}" alt="${tent.name}">
                </div>
                <div class="preview-info">
                    <h4>${tent.name}</h4>
                    <p>${tent.shortDescription}</p>
                    <div class="preview-specs">
                        <span><i class="fas fa-users"></i> ${tent.capacity}</span>
                        <span><i class="fas fa-ruler-combined"></i> ${tent.size}</span>
                    </div>
                </div>
            </div>
        `;
        
        item.insertAdjacentHTML('beforeend', previewHTML);
    }

    hidePreview(item) {
        const preview = item.querySelector('.gallery-preview');
        if (preview) {
            preview.remove();
        }
    }

    openTentViewer(index) {
        this.currentTent = this.getTentData(index);
        if (!this.currentTent) return;

        this.currentView = 0;
        this.updateTentViewer();
        this.showModal();
        this.loadTentDetails();
    }

    updateTentViewer() {
        const tent = this.currentTent;
        if (!tent) return;

        // Update main image
        const tentImage = document.getElementById('tentImage');
        tentImage.src = tent.images[this.currentView];
        tentImage.alt = `${tent.name} - View ${this.currentView + 1}`;

        // Update title and info
        document.getElementById('tentTitle').textContent = tent.name;
        document.getElementById('tentName').textContent = tent.name;
        document.getElementById('tentDescription').textContent = tent.description;
        document.getElementById('tentCapacity').textContent = tent.capacity;
        document.getElementById('tentSize').textContent = tent.size;
        document.getElementById('tentWeight').textContent = tent.weight;

        // Update view indicators
        this.updateViewIndicators();

        // Update navigation buttons
        const prevBtn = document.getElementById('prevViewBtn');
        const nextBtn = document.getElementById('nextViewBtn');
        
        prevBtn.disabled = this.currentView === 0;
        nextBtn.disabled = this.currentView === tent.images.length - 1;
    }

    updateViewIndicators() {
        const indicatorsContainer = document.getElementById('viewIndicators');
        const tent = this.currentTent;
        
        indicatorsContainer.innerHTML = '';
        
        tent.images.forEach((_, index) => {
            const indicator = document.createElement('div');
            indicator.className = `view-indicator ${index === this.currentView ? 'active' : ''}`;
            indicator.addEventListener('click', () => this.goToView(index));
            indicatorsContainer.appendChild(indicator);
        });
    }

    goToView(index) {
        this.currentView = index;
        this.updateTentViewer();
    }

    previousView() {
        if (this.currentView > 0) {
            this.currentView--;
            this.updateTentViewer();
        }
    }

    nextView() {
        if (this.currentView < this.currentTent.images.length - 1) {
            this.currentView++;
            this.updateTentViewer();
        }
    }

    toggleAutoRotate() {
        this.isAutoRotating = !this.isAutoRotating;
        const autoRotateBtn = document.getElementById('autoRotateBtn');
        
        if (this.isAutoRotating) {
            autoRotateBtn.classList.add('active');
            this.startAutoRotate();
        } else {
            autoRotateBtn.classList.remove('active');
            this.stopAutoRotate();
        }
    }

    startAutoRotate() {
        this.autoRotateInterval = setInterval(() => {
            if (this.currentView < this.currentTent.images.length - 1) {
                this.nextView();
            } else {
                this.currentView = 0;
                this.updateTentViewer();
            }
        }, 2000);
    }

    stopAutoRotate() {
        if (this.autoRotateInterval) {
            clearInterval(this.autoRotateInterval);
            this.autoRotateInterval = null;
        }
    }

    toggleFullscreen() {
        const modal = document.getElementById('enhancedGalleryModal');
        const fullscreenBtn = document.getElementById('fullscreenBtn');
        
        if (!document.fullscreenElement) {
            modal.requestFullscreen().then(() => {
                fullscreenBtn.innerHTML = '<i class="fas fa-compress"></i>';
            });
        } else {
            document.exitFullscreen().then(() => {
                fullscreenBtn.innerHTML = '<i class="fas fa-expand"></i>';
            });
        }
    }

    switchTab(tabName) {
        // Update tab buttons
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        document.querySelector(`[data-tab="${tabName}"]`).classList.add('active');

        // Update tab content
        document.querySelectorAll('.tab-pane').forEach(pane => {
            pane.classList.remove('active');
        });
        document.getElementById(tabName).classList.add('active');
    }

    loadTentDetails() {
        const tent = this.currentTent;
        if (!tent) return;

        // Load overview
        document.querySelector('.overview-content').innerHTML = tent.overview;

        // Load specifications
        const specsHTML = Object.entries(tent.specifications).map(([key, value]) => 
            `<div class="spec-row"><span class="spec-label">${key}:</span><span class="spec-value">${value}</span></div>`
        ).join('');
        document.querySelector('.specs-content').innerHTML = specsHTML;

        // Load features
        const featuresHTML = tent.features.map(feature => 
            `<div class="feature-item"><i class="fas fa-check"></i>${feature}</div>`
        ).join('');
        document.querySelector('.features-content').innerHTML = featuresHTML;

        // Load setup guide
        document.querySelector('.setup-content').innerHTML = tent.setupGuide;
    }

    showModal() {
        const modal = document.getElementById('enhancedGalleryModal');
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    closeTentViewer() {
        const modal = document.getElementById('enhancedGalleryModal');
        modal.classList.remove('active');
        document.body.style.overflow = '';
        this.stopAutoRotate();
        this.currentTent = null;
    }

    getTentData(index) {
        const tentData = [
            {
                name: "Wedding Tent",
                shortDescription: "Elegant designs for your special day",
                description: "Our premium wedding tents combine elegance with functionality, creating the perfect backdrop for your special day. Featuring high-quality materials and sophisticated design elements.",
                capacity: "50-200 people",
                size: "6m x 12m - 12m x 24m",
                weight: "150-300 kg",
                images: [
                    "https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?w=800&h=600&fit=crop",
                    "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=600&fit=crop",
                    "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=800&h=600&fit=crop",
                    "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop"
                ],
                overview: `
                    <p>Our wedding tents are designed to create magical moments. With elegant fabric choices, 
                    sophisticated lighting options, and customizable configurations, we ensure your wedding 
                    venue is nothing short of spectacular.</p>
                    <p>Each tent is crafted with attention to detail, featuring weather-resistant materials 
                    and professional-grade construction for peace of mind on your special day.</p>
                `,
                specifications: {
                    "Material": "Premium polyester canvas",
                    "Frame": "Aluminum alloy",
                    "Waterproof": "Yes",
                    "UV Protection": "Yes",
                    "Wind Resistance": "Up to 60 km/h",
                    "Setup Time": "2-4 hours",
                    "Warranty": "2 years"
                },
                features: [
                    "Elegant fabric finishes",
                    "Integrated lighting system",
                    "Weather-resistant construction",
                    "Easy setup and teardown",
                    "Customizable sidewalls",
                    "Professional grade materials"
                ],
                setupGuide: `
                    <h4>Setup Process:</h4>
                    <ol>
                        <li>Site preparation and leveling</li>
                        <li>Frame assembly and positioning</li>
                        <li>Canvas installation and tensioning</li>
                        <li>Sidewall attachment (if required)</li>
                        <li>Lighting and electrical setup</li>
                        <li>Final inspection and testing</li>
                    </ol>
                    <p><strong>Note:</strong> Professional setup recommended for optimal results.</p>
                `
            },
            {
                name: "Camping Tent",
                shortDescription: "Durable and comfortable for outdoor adventures",
                description: "Built for adventure and comfort, our camping tents provide reliable shelter in any weather conditions. Perfect for family camping trips and outdoor expeditions.",
                capacity: "2-8 people",
                size: "2m x 3m - 4m x 6m",
                weight: "5-15 kg",
                images: [
                    "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=800&h=600&fit=crop",
                    "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=600&fit=crop",
                    "https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?w=800&h=600&fit=crop",
                    "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop"
                ],
                overview: `
                    <p>Our camping tents are engineered for durability and comfort in the great outdoors. 
                    Whether you're planning a weekend getaway or an extended expedition, our tents provide 
                    reliable protection from the elements.</p>
                    <p>Lightweight yet sturdy construction makes these tents perfect for backpacking, 
                    car camping, or family adventures.</p>
                `,
                specifications: {
                    "Material": "Ripstop nylon",
                    "Frame": "Fiberglass poles",
                    "Waterproof": "Yes (3000mm rating)",
                    "UV Protection": "Yes",
                    "Wind Resistance": "Up to 40 km/h",
                    "Setup Time": "5-15 minutes",
                    "Warranty": "1 year"
                },
                features: [
                    "Lightweight and portable",
                    "Quick setup design",
                    "Ventilation system",
                    "Waterproof construction",
                    "Durable materials",
                    "Compact storage"
                ],
                setupGuide: `
                    <h4>Setup Process:</h4>
                    <ol>
                        <li>Choose a level, clear site</li>
                        <li>Lay out the tent footprint</li>
                        <li>Assemble tent poles</li>
                        <li>Attach tent body to poles</li>
                        <li>Secure with stakes</li>
                        <li>Attach rainfly if needed</li>
                    </ol>
                    <p><strong>Tip:</strong> Practice setup at home before your trip.</p>
                `
            },
            {
                name: "Event Tent",
                shortDescription: "Perfect for corporate events and celebrations",
                description: "Professional-grade event tents designed for corporate functions, parties, and large gatherings. Spacious, elegant, and built to impress.",
                capacity: "100-500 people",
                size: "10m x 20m - 20m x 40m",
                weight: "500-1000 kg",
                images: [
                    "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=800&h=600&fit=crop",
                    "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=600&fit=crop",
                    "https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?w=800&h=600&fit=crop",
                    "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop"
                ],
                overview: `
                    <p>Our event tents are the perfect solution for large gatherings and corporate functions. 
                    With spacious interiors and professional aesthetics, these tents create impressive venues 
                    for any occasion.</p>
                    <p>Built with commercial-grade materials and designed for extended use, our event tents 
                    provide reliable shelter and elegant presentation for your most important events.</p>
                `,
                specifications: {
                    "Material": "Commercial polyester",
                    "Frame": "Steel truss system",
                    "Waterproof": "Yes",
                    "UV Protection": "Yes",
                    "Wind Resistance": "Up to 80 km/h",
                    "Setup Time": "4-8 hours",
                    "Warranty": "3 years"
                },
                features: [
                    "Large capacity design",
                    "Professional appearance",
                    "Heavy-duty construction",
                    "Modular configuration",
                    "Integrated lighting",
                    "Custom branding options"
                ],
                setupGuide: `
                    <h4>Setup Process:</h4>
                    <ol>
                        <li>Site survey and preparation</li>
                        <li>Foundation and anchoring</li>
                        <li>Truss system assembly</li>
                        <li>Canvas installation</li>
                        <li>Electrical and lighting setup</li>
                        <li>Interior configuration</li>
                        <li>Safety inspection</li>
                    </ol>
                    <p><strong>Professional installation required.</strong></p>
                `
            },
            {
                name: "Party Tent",
                shortDescription: "Spacious and stylish for any celebration",
                description: "Perfect for birthday parties, family gatherings, and social events. Our party tents offer the perfect blend of style, comfort, and functionality for memorable celebrations.",
                capacity: "20-100 people",
                size: "4m x 6m - 8m x 12m",
                weight: "80-200 kg",
                images: [
                    "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=600&fit=crop",
                    "https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?w=800&h=600&fit=crop",
                    "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=800&h=600&fit=crop",
                    "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop"
                ],
                overview: `
                    <p>Our party tents are designed to make your celebrations unforgettable. With vibrant 
                    color options, easy setup, and spacious interiors, these tents create the perfect 
                    atmosphere for any party or gathering.</p>
                    <p>Built with family-friendly features and durable materials, our party tents ensure 
                    your events are both fun and worry-free.</p>
                `,
                specifications: {
                    "Material": "Polyester canvas",
                    "Frame": "Aluminum poles",
                    "Waterproof": "Yes",
                    "UV Protection": "Yes",
                    "Wind Resistance": "Up to 45 km/h",
                    "Setup Time": "30-60 minutes",
                    "Warranty": "1 year"
                },
                features: [
                    "Easy setup design",
                    "Colorful options available",
                    "Spacious interior",
                    "Weather protection",
                    "Family-friendly",
                    "Portable and lightweight"
                ],
                setupGuide: `
                    <h4>Setup Process:</h4>
                    <ol>
                        <li>Choose a flat, clear area</li>
                        <li>Lay out the tent footprint</li>
                        <li>Assemble the frame structure</li>
                        <li>Attach the tent cover</li>
                        <li>Secure with stakes and ropes</li>
                        <li>Add decorations and lighting</li>
                    </ol>
                    <p><strong>Perfect for DIY setup!</strong></p>
                `
            },
            {
                name: "Luxury Tent",
                shortDescription: "Premium comfort for discerning clients",
                description: "Experience the ultimate in tent luxury with our premium collection. These high-end tents combine sophisticated design with exceptional comfort for the most demanding clients.",
                capacity: "10-50 people",
                size: "5m x 8m - 10m x 15m",
                weight: "200-400 kg",
                images: [
                    "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop",
                    "https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?w=800&h=600&fit=crop",
                    "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=600&fit=crop",
                    "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=800&h=600&fit=crop"
                ],
                overview: `
                    <p>Our luxury tents represent the pinnacle of tent craftsmanship. Featuring premium 
                    materials, sophisticated design elements, and exceptional attention to detail, these 
                    tents provide an unparalleled experience for special occasions.</p>
                    <p>From exclusive events to high-end gatherings, our luxury tents deliver the perfect 
                    blend of elegance, comfort, and functionality.</p>
                `,
                specifications: {
                    "Material": "Premium canvas blend",
                    "Frame": "Stainless steel",
                    "Waterproof": "Yes (5000mm rating)",
                    "UV Protection": "Yes",
                    "Wind Resistance": "Up to 70 km/h",
                    "Setup Time": "3-6 hours",
                    "Warranty": "5 years"
                },
                features: [
                    "Premium materials",
                    "Sophisticated design",
                    "Climate control options",
                    "Integrated sound system",
                    "Custom lighting",
                    "Luxury finishes"
                ],
                setupGuide: `
                    <h4>Setup Process:</h4>
                    <ol>
                        <li>Professional site assessment</li>
                        <li>Premium foundation preparation</li>
                        <li>Precision frame assembly</li>
                        <li>Canvas installation and tensioning</li>
                        <li>Luxury interior setup</li>
                        <li>Climate and sound system installation</li>
                        <li>Final quality inspection</li>
                    </ol>
                    <p><strong>Professional luxury setup service included.</strong></p>
                `
            },
            {
                name: "Custom Tent",
                shortDescription: "Tailored to your specific requirements",
                description: "When standard tents won't do, our custom tent solutions are designed to meet your exact specifications. From unique shapes to specialized materials, we bring your vision to life.",
                capacity: "Variable",
                size: "Custom dimensions",
                weight: "Variable",
                images: [
                    "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=600&fit=crop",
                    "https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?w=800&h=600&fit=crop",
                    "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=600&fit=crop",
                    "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop"
                ],
                overview: `
                    <p>Our custom tent service is designed for clients who need something truly unique. 
                    Whether it's a specific shape, size, material, or design requirement, our expert team 
                    works closely with you to create the perfect solution.</p>
                    <p>From concept to completion, we handle every aspect of your custom tent project, 
                    ensuring the final result exceeds your expectations.</p>
                `,
                specifications: {
                    "Material": "Custom selection",
                    "Frame": "Custom design",
                    "Waterproof": "Custom specification",
                    "UV Protection": "Custom specification",
                    "Wind Resistance": "Custom specification",
                    "Setup Time": "Variable",
                    "Warranty": "Custom terms"
                },
                features: [
                    "Fully customizable design",
                    "Expert consultation",
                    "Unique materials available",
                    "Specialized engineering",
                    "Quality craftsmanship",
                    "Ongoing support"
                ],
                setupGuide: `
                    <h4>Custom Process:</h4>
                    <ol>
                        <li>Initial consultation and requirements</li>
                        <li>Design concept development</li>
                        <li>Engineering and prototyping</li>
                        <li>Material selection and sourcing</li>
                        <li>Custom manufacturing</li>
                        <li>Quality testing and inspection</li>
                        <li>Professional installation</li>
                    </ol>
                    <p><strong>Contact us for a custom consultation today!</strong></p>
                `
            }
        ];

        return tentData[index] || null;
    }
}

// Initialize enhanced gallery when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new EnhancedGallery();
});
