function handleClick() {
    console.log("Hello!");
}

function handleMouseOver() {
    console.log("bye!");
}

export default function Button() {
    return (
        <div>
            <button onClick={handleClick}>Click me!</button>
            <p onMouseOver = {handleMouseOver}>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Error numquam 
                dolorum minus voluptates nam perferendis voluptatum expedita, 
                animi minima repudiandae ab, dolor totam aliquam praesentium quia, 
                modi iure iste optio!
            </p>
        </div>
    );
}