import myStyle from './style.module.css'

function Display() {
    const randomContent = "Lorem ipsum dolor sit amet consectetur adipisicing elit. Itaque architecto autem illum debitis repellendus ipsam earum voluptatem, adipisci in, obcaecati, eligendi saepe deserunt ullam. Pariatur, vel expedita. Odio, cumque corrupti?"
    const imgStyle = { width: '500px' }
    const products = [
        { pid: 100, pName: 'apple', band: '5g', price: 120000, display: 'led' },
        { pid: 101, pName: 'samsaung', band: '5g', price: 45000, display: 'led' },
        { pid: 102, pName: 'blackberry', band: '4g', price: 50000, display: 'led' },
        { pid: 103, pName: 'nokia', band: '3g', price: 1200, display: 'lcd' },
        { pid: 104, pName: 'motorola', band: '4g', price: 10000, display: 'lcd' }
    ]
    const showDiv = true
    const showOutput = () => {
        alert("Button Clicked!!!")
    }
    const showName = (content) => {
        alert(`content is : ${content}`)
    }
    const showInputContent = (event) => {
        console.log(event.target.value);
        console.log(`content is: ${event.target.value}`);

    }
    return (
        <div className={myStyle.divStyle} >
            <h1 id={myStyle.mainHead} style={{ textAlign: 'center', color: 'skyblue' }}>REACT Tutorial</h1>
            <img style={imgStyle} src="https://unblast.com/wp-content/uploads/2022/08/Programmer-Illustration.jpg" alt="" />
            <p className={myStyle.pStyle} style={{ width: '75%', textAlign: 'center', paddingLeft: '150px' }}>Syllabus: <br /> {randomContent}</p>
            <h1 className="text-center my-5 text-danger">Product List</h1>
            <table className="table">
                <thead>
                    <tr>
                        <th>Sl No</th>
                        <th>Id</th>
                        <th>Name</th>
                        <th>Band</th>
                        <th>Price</th>
                        <th>Display</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        products.map((item, index) => (
                            <tr key={index}>
                                <td>{index + 1}</td>
                                <td>{item.pid}</td>
                                <td>{item.pName}</td>
                                <td>{item.band}</td>
                                <td>{item.price}</td>
                                <td>{item.display}</td>
                            </tr>
                        ))
                    }
                </tbody>
            </table>
            {
                showDiv ?
                    <div className="border my-5 p-5 rounded">FIRST DIV</div>
                    :
                    <div className="border my-5 p-5 rounded">SECOND DIV</div>
            }
            <div className="text-center my-5">
                <button onClick={showOutput} className='btn btn-primary'>Submit</button>
                <button onClick={() => showName("BUTTON WITH ARGUMENT")} className='btn btn-success mx-2'>BUTTON WITH ARGUMENT</button>
            </div>
            <div className="d-flex justify-content-center my-5">
                <input onChange={e => showInputContent(e)} placeholder='Input your name here!!!' type="text" className="form-control w-50 me-2" />
            </div>
        </div>
    )
}
export default Display