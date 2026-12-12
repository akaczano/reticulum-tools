import { Form, Spinner, Button } from "react-bootstrap";
import { useQuery, useMutation } from "@tanstack/react-query";

import { fetchStatus, sendAnnounce } from "../api/status";

function Info() {
    
    const statusQuery = useQuery({
        queryKey: ["status"],
        queryFn: fetchStatus,
        refetchInterval: 5000
    });

    const announceMutation = useMutation({
        mutationFn: sendAnnounce,        
    });
    
    if (statusQuery.isPending) {
        return <Spinner animation="border" />
    }
    else if (statusQuery.error || !statusQuery.data) {
        return <p style={{ color: "red"}}>{statusQuery.error?.message || "There was a problem"}</p>
    }

    const { hash, name } = statusQuery.data; 
    const url = process.env.REACT_APP_SERVER_URL
    return (
        <Form className="info">
            <Form.Group>
                <Form.Label>Connection</Form.Label>
                <Form.Control size="sm" type="text" disabled value={url} />
            </Form.Group>
            <Form.Group>
                <Form.Label>User</Form.Label>
                <Form.Control size="sm" type="text" disabled value={name} />
            </Form.Group>
            <Form.Group>
                <Form.Label>
                    Identity
                </Form.Label>
                <Form.Control size="sm" type="text" disabled value={hash} />
            </Form.Group>
            <div style={{ marginTop: "10px"}}>
                <Button variant="primary" onClick={() => announceMutation.mutate()}>
                    {announceMutation.isPending ? <Spinner size="sm" animation="border" /> : "Announce"}
                </Button>
                <Button variant="link" style={{ float: "right", color: "cyan" }} >
                    Settings
                </Button>
            </div>            
        </Form>

    );


}


export default Info;