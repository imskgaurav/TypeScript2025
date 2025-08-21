
function handleAction(type: string, status: string): void {
    switch (`${type}-${status}`) {
      case "create-pending":
      case "update-pending":
        console.log("Operation is pending...");
        break;
  
      case "create-success":
        console.log("Creation successful!");
        break;
  
      case "update-success":
        console.log("Update successful!");
        break;
  
      case "delete-error":
        console.log("Delete operation failed.");
        break;
  
      default:
        console.log("Unknown operation.");
    }
  }
  
  // Example usage:
  handleAction("create", "pending");  // Operation is pending...
  handleAction("update", "success");  // Update successful!
  