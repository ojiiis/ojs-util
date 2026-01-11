import mysql from'mysql2'; 

export const database = ({host,user,password,database})=>{
    const db = mysql.createConnection({
        host,
        user,
        password,
        database
    });
    db.connect(err => {
    if (err) {
        console.error('Error connecting to MySQL:', err.stack);
        throw('Invalid database connection.');
        return;
    }
  //  console.log('Connected to MySQL database as id ' + db.threadId);
});
    return (sql, input) => new Promise((resolve, reject) => {
            db.query(sql, input, (err, result) => {
                if (err) {
                    return reject(err);
                }
                resolve(result);
            });
        });
    
}

export const textToUrl = (text)  =>{
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '') // remove special chars
    .replace(/\s+/g, '-')        // replace spaces with -
    .replace(/-+/g, '-');        // collapse multiple -
}

export function formatNumber(value, locale = 'en-US') {
  return new Intl.NumberFormat(locale).format(Number(value) || 0);
}
export const formatCurrency = (amount)=> new Intl.NumberFormat('en-NG', {
  style: 'currency',
  currency: 'NGN'
}).format(amount);