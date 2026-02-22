'use client';

interface Btquote {
    blockquote: string,
    

}
export function Block ({blockquote}: Btquote) {
    return (
        <blockquote className="mt-6 border-l-2 pl-6 italic">
           {blockquote}
        </blockquote>
        
    )
}
  