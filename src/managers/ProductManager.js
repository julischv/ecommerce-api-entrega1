const fs = require('fs').promises;
const path = require('path');

class ProductManager {
    constructor(filePath) {
        this.filePath = path.join(__dirname, '../../data', filePath);
    }

    async getProducts() {
        try {
            const data = await fs.readFile(this.filePath, 'utf-8');
            return JSON.parse(data);
        } catch (error) {
            return [];
        }
    }

    async getProductById(pid) {
        const products = await this.getProducts();
        return products.find(p => p.id == pid);
    }

    async addProduct(productData) {
        const products = await this.getProducts();
        const newId = products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1;
        const newProduct = { id: newId, ...productData };
        products.push(newProduct);
        await fs.writeFile(this.filePath, JSON.stringify(products, null, 2));
        return newProduct;
    }

    async updateProduct(pid, updateData) {
        const products = await this.getProducts();
        const index = products.findIndex(p => p.id == pid);
        if (index === -1) throw new Error('Producto no encontrado');
        products[index] = { ...products[index], ...updateData };
        await fs.writeFile(this.filePath, JSON.stringify(products, null, 2));
        return products[index];
    }

    async deleteProduct(pid) {
        const products = await this.getProducts();
        const filtered = products.filter(p => p.id != pid);
        if (filtered.length === products.length) throw new Error('Producto no encontrado');
        await fs.writeFile(this.filePath, JSON.stringify(filtered, null, 2));
    }
}

module.exports = ProductManager;