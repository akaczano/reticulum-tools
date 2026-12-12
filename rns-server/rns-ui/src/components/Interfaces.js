import { fetchInterfaces } from '../api/status';
import { useQuery } from '@tanstack/react-query';
import { Card, Spinner, Stack } from 'react-bootstrap';

import './Interfaces.css'

function Interfaces() {

    const query = useQuery({ queryKey: ['interfaces'], queryFn: fetchInterfaces })

    const displayStats = (i) => {
        if (i.type === "RNodeInterface") {
            return (<>
                Status: {i.status ? "Up" : "Down"}
            
            </>)
        }
    }    

    const displayInterface = (i) => {        
        return (
            <Card key={`interface_${i.name}`}>
                <Card.Body>
                    <Card.Title>
                        {i.name}
                    </Card.Title>
                    <Card.Subtitle>
                        {i.type}
                    </Card.Subtitle>
                    <Card.Text>
                        {displayStats(i)}                        
                    </Card.Text>
                </Card.Body>
            </Card>
        )
    }     

    const getContent = () => {
    
        if (query.isPending) {
            return <Spinner animation='border' size='lg' />
        }
        else if (query.error || !query.data) {
            return <p color="red">{query.error?.message || "There was a problem"}</p>
        }
        console.log(query.data);
        const {interfaces} = query.data;
        return (
            <div>
                <Stack gap={1} className='interfaces'>
                    {interfaces.map(displayInterface)}
                </Stack>
                <hr />

            </div>
        )
    }
    return (
        <div>            
            <h3> Interfaces </h3>
            <hr />
            { getContent() }
        </div>
    )
} 

export default Interfaces;