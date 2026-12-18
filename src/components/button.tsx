interface ButtonVariant
{
    variant?: "primary" | "outline" | "destructive";    
}

export const Button = ({variant = "primary"}:ButtonVariant) =>
{
    const BaseClase ="rounded-md px-3 py-2 text-sm font-semibold shadow-xs focus-visible:outline-2 focus-visible:outline-offset-2";

    let classNameS = `${BaseClase} bg-sky-300 text-white hover:bg-sky-500 focus-visible:outline-sky-600`;

    if (variant=="destructive")
    {
        classNameS = `${BaseClase} bg-red-500 text-white hover:bg-red-600 focus-visible:outline-red-600`;
    }
    else if(variant== "outline")
    {
        classNameS = `${BaseClase} border border-gray-300 bg-transparent text-gray-700 hover:bg-gray-100 focus-visible:outline-gray-600`;
    }


    return <button type="button" className={classNameS}>Este es un boton</button>;

};

