function Home({data}){
    console.log(data);
    
    return (
        <div className="text-center px-3 py-3 m-5 border border-black border-2">
            <h2>ReactJS</h2>
            <img className="p-3" src="https://img-c.udemycdn.com/course/240x135/5644988_5817_6.jpg" alt="reactimg" />
            <h2 className="text-warning">{data}</h2>
            <p className="fs-5">Lorem ipsum dolor sit amet consectetur, adipisicing elit. Nihil minus odio voluptate eveniet, magnam, et veritatis animi temporibus enim iure at dignissimos veniam. Inventore laudantium nostrum ab, tenetur provident amet.</p>
        </div>
    )
}
export default Home