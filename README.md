# useEffect
-   listens for values to change, before running a set piece of code
-   automate when certain functions are run
-   must be declared on the top level of a react component
-   2 arguments:
    -   callback function - the code you want to run
    -   dependency list (array) of values you want to 'listen' too - when you want to run it

-   if `return` is present in setupfunciton, means cleanup function
    -   runs after a trigger of the useEffect before a rerun of the set up


## When will useEffect run its code?
-   callback function will ALWAYS run on first render
-   have NO dependency list
    - will run code block on EVERY render
-   has EMPTY dependency list
    -   will run ONLY on mount(first render)
    -   this is used to get data from DB
-   has values in dependency array
    -   run once on startup
    -   run once, everytime value changes