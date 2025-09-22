const sushiData = require('./sushi-data.json');

module.exports = {
    getAllSushi: () => sushiData,
    
    getSushiById: (id) => {
        return sushiData.find(sushi => sushi.id === id);
    },
    
    generateMenuHTML: (totalItems = 16) => {
        const menuItems = [];
        
        for (let i = 0; i < totalItems; i++) {
            // Select a random sushi from the array
            const randomIndex = Math.floor(Math.random() * sushiData.length);
            const sushi = sushiData[randomIndex];
            
            menuItems.push(
                `<div class="sushi_item" data-id="${sushi.id}" data-instance="${i}">
                    <img src="${sushi.image}" alt="${sushi.name}" width="75px">
                </div>`
            );
        }
        
        return menuItems.join('');
    }
};