const getDataFromServer = (status, callback)=>{
    if(status){
        setTimeout(()=>{
            const products = [
                'Product 1',
                'Product 2',
                'Product 3'
            ]
            callback(products, null)
        },3000)
    } else {
        const err = new Error('Failed to fetch data')
        callback(null, err)
    }
}

function processData(data, error) {
    try {
        if(error) throw error;
        data.forEach(products => {
            console.log(products)
        })   
    } catch(err) {
        console.log(err.message) 
    }
}

getDataFromServer(true, processData);