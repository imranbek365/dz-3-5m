import { Card } from './components/Card'

export const List = ({arr}) => {
 

    return (
        <div className="container">
            <div className='row'>
                {arr?.map((item) => {
                    return <Card item={item} />
                })}
            </div>
        </div>
    )
}
