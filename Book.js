import React from 'react';
import { useParams } from 'react-router-dom';

const Book = (props) => {
    let params = useParams();
    console.log(params);
    console.log(props);
    let bookid = params.bookid;
    let res = props.onFind(bookid);
    
    if (!res) {
        return <p>해당 도서를 찾을 수 없습니다.</p>;
    }

    return (
        <div id="detail">
            <hr/>
            {/* 도서 1권에 대한 정보 App 컴포넌트에서 Book 컴포넌트 접근할때 도서 1권 정보 전달해 줘야 함. */}
            <p>도서번호 : {res.id} </p>
            <p>도서명 : {res.title} </p>
            <p>도서저자 : {res.author} </p>
            <p>도서개요 : {res.description} </p>
        </div>
    );
};

export default Book;