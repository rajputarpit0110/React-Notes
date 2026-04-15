//                        REACT

//                     Lecture 01 --- RoadMap of React

// react convert hota hai html,css,js me before rendering 
// kyuki browser html css js hi samajhta hai react nhi


// Why to learn react..??
// --- hype , trend , job , to-build UI
// --- makes easy to manage and built frontend


// When should i learn react..??
// --- after mastering js
// --- most project dont need react in initial phase


// Why react was created..??
// --- phantom msg problem (in facebook)
//        jo upar number aata tha uska unread msg ka wo update
//        nhi hota tha seen hone k baad bhi
//        because state(variables) javascript manage krta 
//        hai aur UI ko DOM manage krta hai but dono me 
//        sync nhi tha (JS aur DOM me) ye kaam kia react ne
//        ---waise ye problem ekdum se react ne solve nhi krdi thi
//           kaafi updates k baad ye problem solve hui
//        ---starting me react ko kaafi hate mila chote se kaam 
//           k liye library bnadi
//        ---ise sabse pehle adopt kia khan academy ne fir unsplash ne ... 


// react depth topic -- bable , fibre , virtual-dom , diffing algorithm , 
//                      shaking-tree , hydration

//      Babel ek JavaScript compiler (transpiler) hai jo:
//           Modern JavaScript (ES6+, JSX) ko
//           Old JavaScript (browser-compatible code) me convert karta hai
//      Tum React me aise likhte ho:
//          const App = () => {
//              return <h1>Hello</h1>;
//          };
//      Browser directly JSX samajh hi nahi sakta 
//          Babel ise convert karta hai:
//          const App = () => {
//              return React.createElement("h1", null, "Hello");
//          };


// react is a library 
// framework vs library 
// --- framework (military) -- rules follow -- less freedom
// --- library (cool dude) -- no rules -- more freedom


//   topics to learn
//   ---> core of react (state or ui manupulation , jsx)
//   ---> component reusability
//   ---> reusing of component (props)
//   ---> how to propagate change (hooks)


//   additional addon to react
//   ---> router (react dont have router)
//   ---> state management (react dont have state management)
//        Redux , Redux-toolkit , Zustand , Context-API
//   ---> class based component (old type , pehle aisa hota tha ab  
//                                 function based use hota hai)
//   ---> BAAS Apps (full form : Backend as a Service)
//        social media clone , e-commerce app


//   After React 
//   ---> react is not a complete solution in most cases
//        kharab code generate krke deta hai browser ko SEO k regarding ,
//        optimisation k hisaab se kharab nhi hota , SEO k hisaab se hota hail
//        --- here no SEO , browser render of JS , no routing
//   ---> isliye agar frontend aur pdna hai to framework kro jaise
//        NextJs , Gatsby , Remix


//                           Lecture 02 ---

//    react ek library hai jiske sath react-dom aur react-native aate hai 
//    agar hame website prr kaam krna hai to react-dom ka use krenge react k sath
//    agar mobile app pe kaam krna hai to react native ka use krenge react k sath

//    npm - node package manager jo packages ko system me install krdeta hai use krne k liye
//    npx - node package executer ye directly use krne deta hai bina download kiye system me

//    starting react - " npx create-react-app <filename> " 
//         create-react-app ek software hai 
//         -- abb ham iss utility ko use nhi krte hai kyuki ye bhut bulky utility hai
//            bhut si cheeze aisi hai jo hame chahiye hi nhi
//         nowadays "vite" or "parcel" utility is recommended

//     scrpits-- start => ka kaam hota hai development environment me project ko chalane k liye
//               build => production me use krte hai (detail later)
//                        npm run build krte hi ek folder bnn jaata hai build name ka jo users ko serve kia 
//                        jaata hai naa ki src folder
//               test  => test cases run krne k liye
//               eject => eject krne k liye react se like itna hi kaam tha react ka ab dusri library ka 
//                        dusra kuchh use krunga
//   



//                          Lecture 03 

//     React apna ek alag dom bnata hai(called virtual dom) fir browser k dom se compare krta hai , jaha changes 
//     huye hote hai wahi change krdeta hai

//     React is like make a function write html in it and I can render those html
//     isse html k andar programming capabilities aagyi hai

//     html me script tag nhi hota basic react app bnate hai tbb then how javascript work
//     ---> react-scripts present in package.json js load krati hai in index.html in background
//     ---> but in vite-react app react-scripts not present , yaha direct html page se js judi hoti hai 
//          script tag se 


//     function name starting word capital rakhna pdta hai in react

//     <> </>  --> ise fragment bolte hai in js

//     basic react me component me jo create-react-app se bnate hai use .jsx aur .js dono use krr skte ho but
//     vite wale me kebal .jsx use krr skte bcz of vite rule

//     let username = "arpit rajput"
//     function name= () =>{
//      <h1> My name is {username} </h1>       here {username} is evaluated expression here only evaluated expression 
//                                             hi de skte hai , for if else etc use nhi krr skte
//       }



//                    Lecture 04

//     isme customized react bna krr dekhi thi and dekha tha how internally react works



//                     Lecture 05

//     why need react ---> ui updation easy bnata hai

//     pehle react bhi import krni pdti thi ab ye kaam babble krdeta hai

//     hooks
//     01. useState()
//     useState is a hook which return an array of two size at index 0 it returns 
//     variable value and at sec index it returns a function to set first variable
//     const [counter,setCouter]=useState(10);                right
//     const [counter,couterSet or any name]=useState(10);    right



//                        Lecture 06 --- important for interview


//     https://github.com/acdlite/react-fiber-architecture  yaha se fibre k baare me pdna


//     createRoot() method ek apna dom banata hai aur fir browser k dom se compare krta
//     krta hai , then changes ko render krdeta hai

//     react fibre is a new react engine (introduced in react 16) 
//     --- ye rendering ko control krta hai , purana engine heavy task me freeze ho jaata 
//         tha but react fibre have capabilities to decide where to pause rendering ,
//         resume rendering , give priority and convert heavy task to small chunks to prevent
//         engine freezing 
//     --- its key features - pause and resume rendering , give priority , heavy task to
//                            chunks conversion
//         handle hydration easily (hydration uss process ko bolte hai
//         jbb buttons tags load ho jaate hai but working nhi hote hai bcz js load nhi hui 
//         hoti hai )


//      reconciliation => the algorithm which react uses to differentiate one tree with another
//                        to determine which parts need to be changed

//      reconciliation is the algorithm behind what is popularly understood as the Virtual DOM

//      arrays me keys use krni chahiye naaki directly in react , because fibre new algorithm
//      gives its best performance when there is keys in the list 



//                        Lecture 07

//      React is thinking pe kaam krta hai ki files ko tech k hisaab se divide mtt kro
//      files ko kaam k hisaab se divide kro
//      like dont divide on the basis of html , css , js , divide on the basis of work
//      and these called components

//      content in this lecture : how to pass props 


//                        Lecture 08 - Interview Question



//      function App() {
//   const [counter,setCouter]=useState(10);

//   function add(){
//     setCouter(counter+1);
//     setCouter(counter+1); 
//     setCouter(counter+1);
//     setCouter(counter+1);               ab kya increase button dabane se +4 hoga agar hoga to kyu hoga aur nhi 
//     }                                   to kyu nhi
//                                         ---> fibre new feature to send task in function suppose you want to run 
//                                              same task 4 times then it will take the last task and update it
//                                         ---> but what about if we want to change +4 
//                                              then you can do it with two ways
//                                               1st way => function add(){
//                                                              setCounter(counter+4);   
//                                                          }
//                                               2nd way => function add(){
//                                                              setCounter(prevCounter=>prevCounter+1);
//                                                              setCounter(prevCounter=>prevCounter+1);
//              Now this will update as +4                      setCounter(prevCounter=>prevCounter+1);
//              by making array function inside     --->        setCounter(prevCounter=>prevCounter+1);
//              setCounter it will take all task             } 
//              in sigle-single way


//            some terms related to this :State batching
//              State batching
//              Stale closure
//              Functional updater
//              Asynchronous state updates


//   function sub(){
//     if(counter>0)setCouter(counter-1);
//   } 
//     return(
//       <>
//           <h2>Count = {counter} </h2>
//           <br />
//           <button onClick={add}>Increase</button>
//           <br />
//           <button onClick={sub}>Decrease</button>
//       </>
//     )
// }



//                     Lecture 09 --- Background Changer Project


// ques : useState se koi variable ki value hamne change ki lekin jbb refresh krte hai 
//        to startin wali value hi aajti hai .. whats the reason
// ans : useState stores data in memory, so when the page refreshes, the React app reloads 
//       and state resets to its initial value.
//
//       useState ki value RAM me store hoti hai
//       Page refresh = pura app reload from scratch
//       Matlab:
//        -- Component dobara mount hota hai
//        -- useState(initialValue) fir se run hota hai



//                         Lecture 10 


//       another hook -- useCallback(function,dependencies)
//                        ye ek function leta hai aur dependencies leta hai , dependencies 
//                        mtlb wo cheezein jiske change hone prr function ko re-run krana hai
//                        --- but main point is ye use hota hai memoization k liye ye purani 
//                            values cache me save krke rakhta hai to optimize

//       another hook -- useEffect(function,dependencies)
//                       same work but not for memoization or optimization

//                       iss project ko bina useCallback k bhi banaya jaa skta tha sirf useEffect
//                       use krke , useCallback is used here to optimize only

//       another hook -- useRef()
//                       jbb kisi cheez ka hame reference lena hota hai tbb useRef() kaam aata hai



//                     Lecture 11


//       Mostly api call se jo value aati hai wo string form me hoti hai use json me 
//       handle(convert) krna pdta hai

//       Hooks are the functions which return an array of size 2 , at first index it a
//       variable and at index 2 it a function to change the first variable

//       another hook -- useId() hook



//                      Lecture 12 -- Router 


//       React Rounter DOM -- ye react ka part nhi hai , ye hai third party library

//       React Router k andar kuch cheeje extra hai jaise - Link and Navlink

//       Link ham use krte hai jaise in place of anchor tag - anchor tag pure page ko 
//       re-render(refresh) krdeta tha - isliye anchor tag use nhi krna chahiye
//       ---anchor k andar jo href kaam krta tha wahi kaam yaha to krta hai


//       React-router use krte hai--
//       ek router bnate hai aur wo as a prop paas krte hai in <routerProvider> usme prop 
//       paas krte hai , bina prop k ye kaam nhi krta 


//       Router k baare me seekha -- kaise router bnate hai
//       RouterProvider tag k baare me seekha
//       RouterProvider k andar ek object paas krdete hai jo path aur element batata hai
//       <RouterProvide router={router} />
//       Router banane k 2 ways pde :
//           1- let router = createBrowserRouter([
//                  {
//                    path: '/',
//                    element: <Layout />,
//                    children: [
//                      {
//                        path: '',
//                        element: <Home />
//                      },
//                      {
//                        path:'about',
//                        element:<About/>
//                      },
//                      {
//                        path:'contact',
//                        element:<Contact/>
//                      }
//                    ]
//                  }
//               ])
//           
//           2nd way - let router = createBrowserRouter(
//                            createRoutesFromElements(
//                              <Route path='/' element={<Layout/>}>
//                              <Route path='' element={<Home/>} />
//                              <Route path='about' element={<About/>} />
//                              <Route path='contact' element={<Contact/>} />
//                              <Route path='user/:userid' element={<User/>} />
//                              <Route 
//                                  loader={githubInfoLoader}
//                                  path='github' 
//                                  element={<Github/>} />
//                              </Route>
//                            )
//                          )

// Layout k baare me pda -- outlet se kaise layout bnate hai 
// nested url kaise bnate hai



//                           Lecture - 13 (Context API)

// jbb hame kisi component k andar nested component likhe huye hote hai , 
// like ek app hai uske andar ek left hai ek right hai , right k andar ek component 
// hai dashboard , dashboard k andar ek component hai card , ab card ko data pahuchana
// hai to , sbke through hote huye jaayega jbki baaki components ko iski jarurat bhi
// nhi hai -- ye kaam solve krte hai Context-API se 
// waise ye problem react se pehle bhi thi Veu wagera aur bhi libraries me - to ise solve 
// krne k liye ye cheeje bnai gyi - context api sirf react k liye hai
// generally ye kaam krta hai -- REDUX , aur bhi hai aise eg ZUSTAND
// react k liye -- React-Redux
// and also for this work an easy thing introduced which is -- Redux Toolkit (RTK)

// This concept is known as prop-drealing


//    Steps for context api ----
//         1 - ek context folder banayenge 
//             uske andar ek file UserContext.js and UserContextProvider.jsx banayenge
//     


