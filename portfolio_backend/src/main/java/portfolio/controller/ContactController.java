
package portfolio.controller;

import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import portfolio.entity.ContactMessage;
import portfolio.repository.ContactRepository;

@RestController
@RequestMapping("/contact")
@CrossOrigin(origins = "*")
public class ContactController {

    @Autowired
    private ContactRepository contactRepository;

    @PostMapping
    public ContactMessage saveMessage(@RequestBody ContactMessage msg) {
        return contactRepository.save(msg);
    }

    @GetMapping
    public List<ContactMessage> getAllMessages() {
        return contactRepository.findAll();
    }

    @GetMapping("/{id}")
    public ContactMessage getMessageById(@PathVariable Long id) {
        return contactRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Message not found"));
    }

    @PutMapping("/{id}")
    public ContactMessage updateMessage(@PathVariable Long id,
                                        @RequestBody ContactMessage updatedMsg) {
        ContactMessage msg = contactRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Message not found"));

        msg.setName(updatedMsg.getName());
        msg.setSubject(updatedMsg.getSubject());
        msg.setMobile(updatedMsg.getMobile());
        msg.setEmail(updatedMsg.getEmail());
        msg.setMessage(updatedMsg.getMessage());

        return contactRepository.save(msg);
    }

    @DeleteMapping("/{id}")
    public String deleteMessage(@PathVariable Long id) {
        contactRepository.deleteById(id);
        return "Message deleted successfully";
    }
}
