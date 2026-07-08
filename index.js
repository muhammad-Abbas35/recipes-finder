import express, { urlencoded } from "express"
import axios from "axios"

const API_URL = "https://www.themealdb.com/api/json/v1/1";
const app = express()
const port = 3000

app.use(express.static("public"))
app.use(express.urlencoded({ extended: true }));
app.set('view engine','ejs')


app.get('/', async (req,res)=>{
    try {
        const result = await axios.get(API_URL+'/categories.php')
        res.render('index',{
           categories: result.data.categories,
           meals:null,
           message: "",
           isSerach:false,
        })        
    }
    catch(erorr)
    {
        console.log(erorr);
        res.status(500).send('something went wrong')
    }
})
app.post("/search", async (req, res) => {

    const recipe = req.body.meal;

    try {
        const result = await axios.get(API_URL + `/search.php?s=${recipe}`);
        const categoryResult = await axios.get(API_URL + "/categories.php");
        

        if (result.data.meals === null) {
            return res.render("index", {
                categories: null,
                meals: null,
                message: "No recipes found.",
                isSerach: true,
            });
        }
        res.render("index", {
            categories: null,
            meals: result.data.meals,
            message: "",
            isSerach: true
        });

    } 
    catch (error) {
        console.log(error);
        res.status(500).send("Something went wrong");
    }
});
app.get('/recipes/:category', async (req,res)=>{
    const category = req.params.category
    try{
        const result = await axios.get(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${category}`)
        res.render('recipes', {
        meals: result.data.meals,
        category,
        message:""
        }); 
    }catch(erorr){
        console.log(erorr);
        res.status(500).send("something went wrong")
    }
})
app.get("/recipe/:id", async (req, res) => {
    const id = req.params.id
    
    try{
        const result = await axios.get(API_URL + `/lookup.php?i=${id}`)
        res.render('recipe-details.ejs',{
            recipe: result.data.meals[0],
            message:""
        })
        
    }catch(erorr){
        console.log(erorr);
        res.status(500).send("something went wrong")
    }

});

app.listen(port,()=>{
    console.log(`Server is running on http://localhost:${port}`);
    
})