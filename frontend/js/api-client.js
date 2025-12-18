// StyleSphere API Client Library
// frontend/js/api-client.js
// Handles all API calls to backend endpoints with error handling

class StyleSphereAPI {
    constructor(baseUrl = '/stylesphere/backend/api') {
        this.baseUrl = baseUrl;
        this.sessionToken = localStorage.getItem('sessionToken');
        this.userId = localStorage.getItem('userId');
    }

    /**
     * Make API request with error handling
     */
    async makeRequest(endpoint, method = 'GET', data = null) {
        try {
            const options = {
                method: method,
                headers: {
                    'Content-Type': 'application/json',
                }
            };

            if (this.sessionToken) {
                options.headers['Authorization'] = `Bearer ${this.sessionToken}`;
            }

            if (data && (method === 'POST' || method === 'PUT')) {
                options.body = JSON.stringify(data);
            }

            const response = await fetch(`${this.baseUrl}${endpoint}`, options);
            const jsonResponse = await response.json();

            if (!response.ok) {
                throw {
                    status: response.status,
                    ...jsonResponse
                };
            }

            return jsonResponse;
        } catch (error) {
            console.error(`API Error: ${endpoint}`, error);
            throw error;
        }
    }

    // ===== AUTHENTICATION ENDPOINTS =====

    /**
     * Register new user
     */
    async register(userData) {
        try {
            const response = await this.makeRequest('/register.php', 'POST', {
                firstName: userData.firstName,
                lastName: userData.lastName,
                email: userData.email,
                password: userData.password,
                confirmPassword: userData.confirmPassword,
                bodyShapeId: userData.bodyShapeId || 0,
                stylePersonalityId: userData.stylePersonalityId || 0,
                bust: userData.bust || 0,
                waist: userData.waist || 0,
                hips: userData.hips || 0,
                inseam: userData.inseam || 0
            });

            if (response.success) {
                this.userId = response.data.userId;
                localStorage.setItem('userId', this.userId);
                localStorage.setItem('userName', `${response.data.firstName} ${response.data.lastName}`);
            }

            return response;
        } catch (error) {
            throw error;
        }
    }

    /**
     * Login user
     */
    async login(email, password) {
        try {
            const response = await this.makeRequest('/login.php', 'POST', {
                email: email,
                password: password
            });

            if (response.success) {
                this.sessionToken = response.data.sessionToken;
                this.userId = response.data.userId;
                localStorage.setItem('sessionToken', this.sessionToken);
                localStorage.setItem('userId', this.userId);
                localStorage.setItem('userName', `${response.data.firstName} ${response.data.lastName}`);
                localStorage.setItem('userEmail', response.data.email);
            }

            return response;
        } catch (error) {
            throw error;
        }
    }

    /**
     * Logout user
     */
    logout() {
        localStorage.removeItem('sessionToken');
        localStorage.removeItem('userId');
        localStorage.removeItem('userName');
        localStorage.removeItem('userEmail');
        this.sessionToken = null;
        this.userId = null;
        // Redirect to public home page
        window.location.href = 'index.html';
    }

    /**
     * Check if user is logged in
     */
    isLoggedIn() {
        return !!this.sessionToken && !!this.userId;
    }

    // ===== USER PROFILE ENDPOINTS =====

    /**
     * Get user profile
     */
    async getProfile(userId = null) {
        const id = userId || this.userId;
        if (!id) {
            throw new Error('User ID required');
        }

        return await this.makeRequest(`/profile.php?userId=${id}`, 'GET');
    }

    /**
     * Update user profile
     */
    async updateProfile(profileData) {
        if (!this.userId) {
            throw new Error('Not logged in');
        }

        return await this.makeRequest('/profile.php', 'PUT', {
            userId: this.userId,
            bodyShapeId: profileData.bodyShapeId,
            stylePersonalityId: profileData.stylePersonalityId,
            bust: profileData.bust || 0,
            waist: profileData.waist || 0,
            hips: profileData.hips || 0,
            inseam: profileData.inseam || 0,
            shoulderWidth: profileData.shoulderWidth || 0,
            armLength: profileData.armLength || 0
        });
    }

    // ===== BODY SHAPES & STYLES ENDPOINTS =====

    /**
     * Get all body shapes and style personalities
     */
    async getBodyShapesAndStyles() {
        return await this.makeRequest('/body-shapes-styles.php', 'GET');
    }

    // ===== GALLERY ENDPOINTS =====

    /**
     * Get gallery images
     */
    async getGallery(options = {}) {
        let endpoint = '/gallery.php?';
        
        if (options.bodyShapeId) {
            endpoint += `bodyShapeId=${options.bodyShapeId}&`;
        }
        if (options.featured) {
            endpoint += 'featured=true&';
        }
        
        endpoint += `limit=${options.limit || 12}&offset=${options.offset || 0}`;

        return await this.makeRequest(endpoint, 'GET');
    }

    // ===== RETAILERS ENDPOINTS =====

    /**
     * Get retailers by location
     */
    async getRetailersNearby(latitude, longitude, options = {}) {
        let endpoint = `/retailers.php?latitude=${latitude}&longitude=${longitude}&radius=${options.radius || 10}`;
        
        if (options.limit) {
            endpoint += `&limit=${options.limit}`;
        }

        return await this.makeRequest(endpoint, 'GET');
    }

    /**
     * Get retailers by body shape
     */
    async getRetailersForBodyShape(bodyShapeName, limit = 20) {
        return await this.makeRequest(`/retailers.php?bodyShape=${bodyShapeName}&limit=${limit}`, 'GET');
    }

    /**
     * Get all retailers
     */
    async getAllRetailers(limit = 20, offset = 0) {
        return await this.makeRequest(`/retailers.php?limit=${limit}&offset=${offset}`, 'GET');
    }

    // ===== CONTACT & NEWSLETTER ENDPOINTS =====

    /**
     * Submit contact form
     */
    async submitContact(contactData) {
        return await this.makeRequest('/contact.php', 'POST', {
            name: contactData.name,
            email: contactData.email,
            subject: contactData.subject,
            message: contactData.message,
            type: contactData.type || 'general'
        });
    }

    /**
     * Subscribe to newsletter
     */
    async subscribeNewsletter(email, firstName, bodyShape, stylePersonality) {
        return await this.makeRequest('/newsletter.php', 'POST', {
            email: email,
            firstName: firstName,
            bodyShape: bodyShape,
            stylePersonality: stylePersonality
        });
    }

    /**
     * Unsubscribe from newsletter
     */
    async unsubscribeNewsletter(email) {
        return await this.makeRequest(`/newsletter.php?email=${encodeURIComponent(email)}`, 'DELETE');
    }
}

// Create global API instance
const api = new StyleSphereAPI();
