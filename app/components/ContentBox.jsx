import AuthorBox from "./AuthorBox";

export default function ContentBox(){
    return (
        <article className="p-4 flex flex-col justify-between">
            <h1 className="text-xl font-bold">Shift the overall look and feel by adding these wonderful touches to furniture in your home</h1>
            <p> Ever been in a room and felt like something was missing? Perhaps it felt slightly bare and uninviting.
                I’ve got some simple tips to help you make any room feel complete.</p>
            <AuthorBox/>
        </article>
    )
}